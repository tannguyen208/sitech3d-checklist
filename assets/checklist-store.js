/* Lớp dữ liệu của checklist: Content (cấu trúc: tab → topic → item → todo) và
 * State (tiến độ). Cấu trúc chi tiết: xem chú thích đầu checklist-data.js.
 * UI chỉ đọc/ghi qua Store, không đụng trực tiếp bộ nhớ trình duyệt.
 * Lưu trong IndexedDB (bất đồng bộ): UI phải `await Store.ready` trước khi dùng.
 */
const Store=(()=>{
  /* Toàn bộ dữ liệu là MỘT bản ghi (IndexedDB "sitech3d-checklist" › store "data" › khóa "db"):
   *   { v:2, current:'<id>', prefs:{…}, projects:{ '<id>':{ name, created, updated, content, state } } }
   * Mỗi công trình có Content + State riêng. prefs: tùy chọn giao diện dùng chung. */
  const KEY='sitech3d-checklist';
  const IDB_NAME=KEY,IDB_STORE='data',IDB_KEY='db';
  const LEGACY='sitech3d-checklist-v1',LEGACY_CONTENT='sitech3d-checklist-content-v3';
  const LEGACY_PREFS=['tab','only','compact'];
  const TEXT_FIELDS=['title','heading','sub','vi','short','flow','tip','group','memoHint'];
  const clone=o=>JSON.parse(JSON.stringify(o));
  const lsGet=k=>{try{return localStorage.getItem(k)}catch{return null}};
  const lsJson=k=>{try{return JSON.parse(lsGet(k))}catch{return null}};
  const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const text=(v,max=400)=>String(v??'').trim().slice(0,max);
  const isObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
  /* Ngày cập nhật mẫu (テンプレ更新日, ô M1 của mẫu "Kiểm tra bản vẽ"): mặc định hôm nay,
   * tự đổi sang hôm nay mỗi khi tab Kiểm tra bản vẽ có thay đổi; ngày đã lưu được giữ đến lần đổi sau. */
  const DATE_KEY='0-book:date';
  const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
  const emit=(name,detail)=>{if(typeof dispatchEvent==='function')dispatchEvent(new CustomEvent(name,{detail}))};

  /* ---------- IndexedDB ---------- */
  const req=r=>new Promise((ok,fail)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error)});
  let idb=null;
  async function openIdb(){
    if(typeof indexedDB==='undefined')throw Error('Trình duyệt không hỗ trợ IndexedDB');
    const r=indexedDB.open(IDB_NAME,1);
    r.onupgradeneeded=()=>r.result.createObjectStore(IDB_STORE);
    const conn=await req(r);
    /* Database bị xóa / nâng cấp ở nơi khác: nhả kết nối để không chặn, tab này ngừng ghi. */
    conn.onversionchange=()=>{conn.close();markStale()};
    return conn;
  }
  const idbGet=key=>req(idb.transaction(IDB_STORE).objectStore(IDB_STORE).get(key));
  /* "rev" = số lần ghi. Ghi kèm kiểm tra rev trong CÙNG giao dịch: nếu tab khác đã ghi
   * sau lần đọc/ghi gần nhất của tab này thì không ghi đè (trả về false). */
  let lastRev=0;
  function idbWrite(value){
    return new Promise((ok,fail)=>{
      const tx=idb.transaction(IDB_STORE,'readwrite'),st=tx.objectStore(IDB_STORE);
      let conflict=false;
      const r=st.get('rev');
      r.onsuccess=()=>{
        if((r.result||0)!==lastRev){conflict=true;return}
        st.put(value,IDB_KEY);st.put(lastRev+1,'rev');
      };
      tx.oncomplete=()=>{if(!conflict)lastRev++;ok(!conflict)};
      tx.onerror=tx.onabort=()=>fail(tx.error);
    });
  }

  /* Phát hiện tab khác đã ghi: BroadcastChannel (báo ngay) + kiểm tra rev khi quay lại tab. */
  const TAB=uid('tab');
  const channel=typeof BroadcastChannel==='function'?new BroadcastChannel(KEY):null;
  let stale=false;
  const markStale=()=>{if(!stale){stale=true;emit('store:stale')}};
  if(channel)channel.onmessage=e=>{if(e.data?.from!==TAB)markStale()};
  async function checkFresh(){
    if(!idb||stale)return;
    await chain;
    try{if(((await idbGet('rev'))||0)!==lastRev)markStale()}catch{}
  }
  if(typeof addEventListener==='function'){
    addEventListener('focus',checkFresh);
    addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkFresh()});
  }

  let db,prefs,project,content,state;
  const ready=(async()=>{
    let stored=null;
    try{idb=await openIdb();stored=await idbGet(IDB_KEY);lastRev=(await idbGet('rev'))||0}
    catch(err){idb=null;emit('store:error',{reason:'unavailable',error:err})}
    db=isObj(stored)?stored:fromLocalStorage();
    if(!isObj(db.projects)){
      /* Bản một công trình { content, state, prefs } → công trình đầu tiên. */
      const id=uid('p'),now=Date.now();
      db={v:2,prefs:db.prefs,current:id,projects:{[id]:{name:'Công trình 1',created:now,updated:now,content:db.content,state:db.state}}};
    }
    if(!isObj(db.prefs))db.prefs={};
    if(!db.projects[db.current])db.current=Object.keys(db.projects)[0];
    if(!db.current){
      const id=uid('p'),now=Date.now();
      db.projects[id]={name:'Công trình 1',created:now,updated:now};db.current=id;
    }
    prefs=db.prefs;
    project=db.projects[db.current];
    const before=isObj(stored)?JSON.stringify(project):null;
    upgrade(project);
    content=project.content;state=project.state;
    /* Chỉ ghi khi có chuyển đổi/nâng cấp; mở thêm tab không làm tab khác thành "cũ". */
    if(JSON.stringify(project)!==before)persist(false);
    /* Đã chuyển sang IndexedDB thì xóa dữ liệu localStorage cũ. Chỉ xóa khi ghi thành công. */
    if(idb&&!isObj(stored)){
      try{
        await flush();
        if(!writeFailed)for(const k of [KEY,LEGACY,LEGACY_CONTENT,...LEGACY_PREFS.map(p=>LEGACY+'-'+p)])localStorage.removeItem(k);
      }catch{}
    }
    return api;
  })();
  /* Dữ liệu từ các phiên bản dùng localStorage (1 key gộp, hoặc 5 key cũ hơn). */
  function fromLocalStorage(){
    const merged=lsJson(KEY);
    if(isObj(merged))return merged;
    const prefs={};
    for(const p of LEGACY_PREFS){
      const v=lsGet(LEGACY+'-'+p);
      if(v!==null)prefs[p]=p==='tab'?Number(v)||0:v==='1';
    }
    return {content:lsJson(LEGACY_CONTENT),state:lsJson(LEGACY),prefs};
  }

  /* Ghi bất đồng bộ, gộp các lần ghi liên tiếp thành một. Lỗi → sự kiện 'store:error'.
   * touch=false: chỉ đổi tùy chọn giao diện, không tính là cập nhật công trình. */
  let chain=Promise.resolve(),queued=false,writeFailed=false;
  function persist(touch=true){
    if(stale){emit('store:error',{reason:'stale'});return false}
    if(touch)project.updated=Date.now();
    if(queued)return true;
    queued=true;
    chain=chain.then(async()=>{
      queued=false;
      if(stale)return;
      if(idb){if(!await idbWrite(db)){writeFailed=true;return markStale()}}
      else localStorage.setItem(KEY,JSON.stringify(db));
      writeFailed=false;
      channel?.postMessage({from:TAB});
    }).catch(err=>{
      writeFailed=true;
      emit('store:error',{reason:err?.name==='QuotaExceededError'?'quota':'write',error:err});
    });
    return true;
  }
  /* Chờ mọi lần ghi xong (gọi trước khi tải lại trang). Trả về false nếu lần ghi cuối lỗi. */
  async function flush(){await chain;return !writeFailed}

  /* Chuẩn hóa + nâng cấp dữ liệu một công trình (lúc mở app và khi khôi phục bản sao lưu). */
  function upgrade(p){
    const st=isObj(p.state)?p.state:{};
    const valid=c=>c&&c.version===3&&Array.isArray(c.tabs)&&c.tabs.length===DEFAULT_CONTENT.tabs.length;
    const fresh=!valid(p.content);
    const c=fresh?clone(DEFAULT_CONTENT):p.content;
    /* Cập nhật câu chữ mặc định: trường nào người dùng chưa tự sửa thì lấy bản mới trong
     * DEFAULT_CONTENT. c.textBase = bản mặc định lúc lưu gần nhất; dữ liệu cũ chưa có
     * textBase thì so với LEGACY_TEXT (checklist-legacy-text.js). Chữ đã tự sửa được giữ nguyên. */
    if(!fresh){
      const base=c.textBase,legacyText=typeof LEGACY_TEXT==='object'?LEGACY_TEXT:{};
      const saved=textNodes(c);
      for(const [path,def] of textNodes(DEFAULT_CONTENT)){
        const node=saved.get(path);if(!node)continue;
        for(const f of TEXT_FIELDS){
          if(def[f]===undefined||node[f]===def[f])continue;
          const untouched=base?node[f]===base[path]?.[f]:node[f]!==undefined&&(legacyText[path]?.[f]||[]).includes(node[f]);
          if(untouched)node[f]=def[f];
        }
      }
    }
    c.textBase=defaultTexts();
    /* Migration v1 → v2: kết quả cũ của bước tự kiểm chỉ là true/false. */
    if(!st.version){
      for(const t of DEFAULT_CONTENT.tabs[1].topics)for(const it of t.items){
        const id=t.id+'-'+it.key;
        if(st[id]===true){st[id+':1']='〇';delete st[id]}
      }
      if(['〇','差異有','要相談','-'].includes(st['0-3-5'])){st.oldMode=st['0-3-5'];delete st['0-3-5']}
      st.version=2;
    }
    /* Migration v2 → v3: mục tùy chỉnh "custom:<bước>" chuyển vào Content. */
    if(st.version<3){
      for(const k of Object.keys(st)){
        if(!k.startsWith('custom:'))continue;
        const topic=fresh?c.tabs[1].topics.find(t=>t.id==='1-'+k.slice(7)):null;
        if(topic)for(const it of st[k]||[])topic.items.push(customItem(it));
        delete st[k];
      }
      st.version=3;
    }
    if(!st[DATE_KEY])st[DATE_KEY]=today();
    p.content=c;p.state=st;
    p.name=text(p.name,120)||'Công trình';
    p.created=Number(p.created)||Date.now();p.updated=Number(p.updated)||p.created;
    return p;
  }

  function textNodes(c){
    const out=new Map();
    c.tabs.forEach((tab,i)=>{
      out.set('tab:'+i,tab);
      for(const t of tab.topics){
        out.set(t.id,t);
        if(t.review)out.set(t.review.id,t.review);
        for(const it of t.items)out.set(t.id+'-'+it.key,it);
      }
    });
    return out;
  }
  function defaultTexts(){
    const base={};
    for(const [path,node] of textNodes(DEFAULT_CONTENT)){
      const o={};for(const f of TEXT_FIELDS)if(node[f]!==undefined)o[f]=node[f];
      base[path]=o;
    }
    return base;
  }
  function customItem(it){
    return {key:it.key,vi:text(it.vi),ja:text(it.ja)||'独自',group:it.g||'独自 · Tùy chỉnh',todos:[]};
  }

  /* ---------- truy vấn ---------- */
  function tabIndexOf(topicId){return Number(String(topicId).split('-')[0])}
  function findTopic(id){
    const tab=content.tabs[tabIndexOf(id)];
    return tab?.topics.find(t=>t.id===id||t.review?.id===id)||null;
  }
  function findItem(topicId,key){return findTopic(topicId)?.items.find(i=>i.key===key)||null}
  /* Danh sách "bước" hiển thị của một tab. Tab 'rounds' tách mỗi topic thành bước lập + bước kiểm. */
  function steps(tabIndex){
    const tab=content.tabs[tabIndex],out=[];
    tab.topics.forEach(t=>{
      out.push({id:t.id,role:t.who==='chk'?'ck':'me',vi:t.vi,ja:t.ja,short:t.short,flow:t.flow,topic:t,owner:true,pair:t.review?.id});
      if(t.review)out.push({id:t.review.id,role:'ck',vi:t.review.vi,ja:t.review.ja,short:t.review.short,flow:t.review.flow,topic:t,owner:false,pair:t.id});
    });
    out.forEach((s,i)=>s.number=tab.mode==='rounds'?i+1:label(i));
    return out;
  }
  const label=i=>i<26?String.fromCharCode(65+i):String(i+1);

  /* ---------- lưu ---------- */
  const saveContent=()=>persist();
  const saveState=()=>persist();
  const pref=name=>prefs[name];
  /* Tùy chọn giao diện: chỉ vá trường prefs của bản ghi, không tăng rev và không ghi đè dữ liệu
   * công trình, nên đổi tab / bật lọc ở tab này không làm tab khác thành "cũ". */
  function setPref(name,value){
    if(prefs[name]===value)return;
    prefs[name]=value;
    if(!idb){if(!stale)persist(false);return}
    chain=chain.then(()=>new Promise((ok,fail)=>{
      const tx=idb.transaction(IDB_STORE,'readwrite'),st=tx.objectStore(IDB_STORE),r=st.get(IDB_KEY);
      r.onsuccess=()=>{if(isObj(r.result)){r.result.prefs={...r.result.prefs,[name]:value};st.put(r.result,IDB_KEY)}};
      tx.oncomplete=()=>ok();
      tx.onerror=tx.onabort=()=>fail(tx.error);
    })).catch(()=>{});   // lỗi lưu tùy chọn giao diện không đáng báo
  }
  function setValue(key,value){
    if(value===undefined||value==='')delete state[key];else state[key]=value;
    if(key.startsWith('0-')&&key!==DATE_KEY)state[DATE_KEY]=today();
    saveState();
  }
  function clearItemState(id){
    for(const k of Object.keys(state))if(k===id||k.startsWith(id+':'))delete state[k];
  }

  /* ---------- CRUD: Topic ---------- */
  function addTopic(tabIndex,data){
    const tab=content.tabs[tabIndex],id=tabIndex+'-'+uid('u');
    const topic={id,who:tab.mode==='rounds'?'me':(data.who==='chk'?'chk':'me'),vi:text(data.vi),ja:text(data.ja),items:[]};
    if(text(data.short))topic.short=text(data.short);
    if(text(data.flow,600))topic.flow=text(data.flow,600);
    if(tab.mode==='rounds')topic.review={
      id:id+'r',vi:text(data.reviewVi)||'Kiểm tra: '+topic.vi,ja:text(data.reviewJa)||'【メイン・補助】',
      flow:'Kiểm tra các mục người lập đã đánh 〇. Chọn ○ nếu đạt, 修正 nếu cần sửa. Người lập sửa xong sẽ gửi lại ở lần kiểm tiếp theo.'
    };
    tab.topics.push(topic);saveContent();
    return topic;
  }
  function updateTopic(id,data){
    const topic=findTopic(id);if(!topic)return;
    const target=topic.id===id?topic:topic.review;
    target.vi=text(data.vi)||target.vi;
    target.ja=text(data.ja);
    target.short=text(data.short)||undefined;
    target.flow=text(data.flow,600)||undefined;
    if(target===topic&&!topic.review&&data.who)topic.who=data.who==='chk'?'chk':'me';
    saveContent();
  }
  function removeTopic(id){
    const topic=findTopic(id);if(!topic)return;
    snapshot();
    const tab=content.tabs[tabIndexOf(id)];
    const prefixes=[topic.id,topic.review?.id].filter(Boolean).map(p=>p+'-');
    for(const k of Object.keys(state))if(prefixes.some(p=>k.startsWith(p)))delete state[k];
    tab.topics.splice(tab.topics.indexOf(topic),1);
    saveContent();saveState();
  }
  function moveTopic(id,dir){
    const topic=findTopic(id);if(!topic)return;
    const list=content.tabs[tabIndexOf(id)].topics,i=list.indexOf(topic),j=i+dir;
    if(j<0||j>=list.length)return;
    [list[i],list[j]]=[list[j],list[i]];saveContent();
  }

  /* ---------- CRUD: Item (chi tiết) ---------- */
  function configureInput(item,data){
    if(data.inputKind==='none'){
      delete item.inputLabel;delete item.inputOptions;
      return;
    }
    if(data.inputLabel!==undefined){
      item.inputKind=data.inputKind;
      item.inputLabel=text(data.inputLabel,160);
      if(data.inputKind==='multi')item.inputOptions=[...new Set(data.inputOptions.split(/\r?\n/).map(s=>s.trim()).filter(Boolean))];
    }
  }
  function addItem(topicId,data){
    const topic=findTopic(topicId);if(!topic)return null;
    const item={key:uid('x'),vi:text(data.vi),ja:text(data.ja),todos:[]};
    if(text(data.tip,600))item.tip=text(data.tip,600);
    if(text(data.group))item.group=text(data.group);
    if(text(data.memoHint,300))item.memoHint=text(data.memoHint,300);
    configureInput(item,data);
    topic.items.push(item);saveContent();
    return item;
  }
  // Cell addresses belong to the template. Labels and options are editable.
  function excelInput(id){
    const [tab,t,k]=id.split('-'),topic=tab+'-'+t;
    const spec=DEFAULT_CONTENT.tabs[Number(tab)].topics.find(t=>t.id===topic)?.items.find(i=>i.key===k)?.excelInput;
    const item=findItem(topic,k);
    if(!spec&&(!item?.inputLabel||findTopic(topic)?.id!==topic))return null;
    const choices=item?.inputOptions??spec?.options??[];
    return {...spec,key:id+':'+(spec?.field||'extra'),label:item?.inputLabel||spec?.label,
      choices,options:item?.inputKind==='text'?[]:choices};

  }
  function splitInput(spec,value){
    const selected=new Set(),other=[];
    for(const token of (value||'').split(', ')){
      if(!token)continue;
      const match=spec.options.find(opt=>{
        const parts=opt.match(/^(.+?)\s*\(([^()]+)\)$/);
        return [opt,parts?.[1],parts?.[2]].some(s=>s&&s.trim().toLowerCase()===token.trim().toLowerCase());
      });
      if(match)selected.add(match);else other.push(token);
    }
    return {selected,other:other.join(', ')};
  }
  function excelValue(id,value,jaOnly){
    const spec=excelInput(id);
    if(!value||!spec?.options.length)return value;
    const {selected,other}=splitInput(spec,value);
    if(!selected.size)return value;
    const items=[...selected].map(s=>jaOnly?s.replace(/^.+?\s*\(([^()]+)\)$/,'$1'):s);
    if(other)items.push(other);
    return items.join(', ');
  }
  function updateItem(topicId,key,data){
    const item=findItem(topicId,key);if(!item)return;
    item.vi=text(data.vi)||item.vi;
    item.ja=text(data.ja);
    item.tip=text(data.tip,600)||undefined;
    item.group=text(data.group)||undefined;
    item.memoHint=text(data.memoHint,300)||undefined;
    if(data.inputKind==='none'&&state[topicId+'-'+key+':extra']){
      const id=topicId+'-'+key;
      setValue(id+':memo',[item.inputLabel+' · '+state[id+':extra'],state[id+':memo']].filter(Boolean).join('\n'));
      setValue(id+':extra',undefined);
    }
    configureInput(item,data);
    saveContent();
  }
  function removeItem(topicId,key){
    const topic=findTopic(topicId);if(!topic)return;
    snapshot();
    topic.items=topic.items.filter(i=>i.key!==key);
    for(const t of [topic.id,topic.review?.id].filter(Boolean))clearItemState(t+'-'+key);
    saveContent();saveState();
  }
  function moveItem(topicId,key,dir){
    const list=findTopic(topicId)?.items;if(!list)return;
    const i=list.findIndex(x=>x.key===key),j=i+dir;
    if(i<0||j<0||j>=list.length)return;
    [list[i],list[j]]=[list[j],list[i]];saveContent();
  }

  /* ---------- CRUD: Todo ---------- */
  function addTodo(topicId,key,value){
    const item=findItem(topicId,key),t=text(value,300);
    if(!item||!t)return null;
    const todo={id:uid('t'),text:t,done:false};
    (item.todos??=[]).push(todo);saveContent();
    return todo;
  }
  function updateTodo(topicId,key,todoId,patch){
    const todo=findItem(topicId,key)?.todos?.find(t=>t.id===todoId);if(!todo)return;
    if('text' in patch){const t=text(patch.text,300);if(t)todo.text=t}
    if('done' in patch)todo.done=!!patch.done;
    saveContent();
  }
  function removeTodo(topicId,key,todoId){
    const item=findItem(topicId,key);if(!item)return;
    snapshot();
    item.todos=(item.todos||[]).filter(t=>t.id!==todoId);saveContent();
  }

  /* ---------- reset / khôi phục ---------- */
  function resetProgress(tabIndex){
    snapshot();
    for(const k of Object.keys(state)){
      if(k.startsWith(tabIndex+'-')||(tabIndex===0&&k==='oldMode'))delete state[k];
    }
    for(const t of content.tabs[tabIndex].topics)for(const it of t.items)for(const td of it.todos||[])td.done=false;
    if(tabIndex===0)state[DATE_KEY]=today();
    saveState();saveContent();
  }
  function restoreDefaults(tabIndex){
    snapshot();
    const before=new Set(content.tabs[tabIndex].topics.flatMap(t=>[t.id,t.review?.id]));
    content.tabs[tabIndex]=clone(DEFAULT_CONTENT.tabs[tabIndex]);
    const after=new Set(content.tabs[tabIndex].topics.flatMap(t=>[t.id,t.review?.id]));
    for(const k of Object.keys(state)){
      const tid=k.split('-').slice(0,2).join('-');
      if(before.has(tid)&&!after.has(tid))delete state[k];
    }
    saveContent();saveState();
  }

  /* ---------- Excel: chuyển sang/về định dạng của mẫu Excel công ty ---------- */
  const builtinKeys=tabIndex=>new Map(DEFAULT_CONTENT.tabs[tabIndex].topics.map(t=>[t.id,new Set(t.items.map(i=>i.key))]));
  /* Trả về state theo khóa cũ cho createChecklistFile + danh sách phần không có chỗ trong mẫu. */
  function toExcelState(tabIndex){
    const out={...state},skipped=[],keys=builtinKeys(tabIndex);
    for(const topic of content.tabs[tabIndex].topics){
      const base=keys.get(topic.id);
      if(!base){skipped.push(topic.vi+' ('+topic.items.length+' mục)');continue}
      const present=new Set(topic.items.map(i=>i.key));
      for(const k of base)if(!present.has(k)){
        if(tabIndex)out[topic.id+'-'+k]='na';
        else delete out[topic.id+'-'+k];
      }
      const extra=topic.items.filter(i=>!base.has(i.key));
      if(!extra.length)continue;
      if(tabIndex)out['custom:'+topic.id.split('-')[1]]=extra.map(i=>({key:i.key,vi:i.vi,ja:i.ja||'独自',group:i.group}));
      else skipped.push(topic.vi+': '+extra.length+' mục tự thêm');
    }
    return {state:out,skipped};
  }
  /* Nhận kết quả readChecklistFile: thay tiến độ của các bước có trong mẫu và mục tùy chỉnh của chúng. */
  function importExcel(books){
    snapshot();
    for(const {tab,state:incoming} of books){
      const keys=builtinKeys(tab);
      const builtinIds=new Set(DEFAULT_CONTENT.tabs[tab].topics.flatMap(t=>[t.id,t.review?.id]).filter(Boolean));
      for(const k of Object.keys(state)){
        if((tab===1&&k.startsWith('1-book:'))||builtinIds.has(k.split('-').slice(0,2).join('-'))||(!tab&&k==='oldMode'))delete state[k];
      }
      for(const [k,v] of Object.entries(incoming)){
        if(!k.startsWith('custom:'))state[k]=v;
      }
      if(tab){
        for(const [id,base] of keys){
          let topic=findTopic(id);
          if(!topic){
            topic=clone(DEFAULT_CONTENT.tabs[tab].topics.find(t=>t.id===id));
            content.tabs[tab].topics.push(topic);
          }
          topic.items=topic.items.filter(i=>base.has(i.key));
          for(const it of incoming['custom:'+id.split('-')[1]]||[])topic.items.push(customItem(it));
        }
      }
    }
    saveState();saveContent();
  }

  /* ---------- hoàn tác (1 bước, trong phiên đang mở) ---------- */
  let snap=null;
  function snapshot(){snap=JSON.stringify({content,state})}
  function undo(){
    if(!snap)return false;
    const s=JSON.parse(snap);snap=null;
    content=project.content=s.content;
    for(const k of Object.keys(state))delete state[k];
    Object.assign(state,s.state);   // giữ nguyên object để UI (S) vẫn trỏ đúng
    persist();
    return true;
  }

  /* ---------- công trình ---------- */
  function projects(){
    return Object.entries(db.projects)
      .map(([id,p])=>({id,name:p.name,created:p.created,updated:p.updated,current:id===db.current}))
      .sort((a,b)=>b.updated-a.updated);
  }
  const currentProject=()=>({id:db.current,name:project.name});
  /* fromCurrent=true: chép nội dung (chủ đề, mục tự thêm) của công trình đang mở, tiến độ để trống.
   * Tạo / chuyển / xóa xong, UI gọi `await Store.flush()` rồi tải lại trang. */
  function createProject(name,fromCurrent=true){
    const id=uid('p'),now=Date.now();
    let c;
    if(fromCurrent){
      c=clone(content);
      for(const tab of c.tabs)for(const t of tab.topics)for(const it of t.items)for(const td of it.todos||[])td.done=false;
    }else c=clone(DEFAULT_CONTENT);
    db.projects[id]=upgrade({name:text(name,120)||'Công trình mới',created:now,updated:now,content:c,state:{version:3}});
    db.current=id;
    return persist(false)?id:null;
  }
  function renameProject(id,name){
    const p=db.projects[id],n=text(name,120);
    if(!p||!n)return false;
    p.name=n;return persist(false);
  }
  function deleteProject(id){
    if(!db.projects[id]||Object.keys(db.projects).length<2)return false;
    delete db.projects[id];
    if(db.current===id)db.current=projects()[0].id;
    return persist(false);
  }
  function switchProject(id){
    if(!db.projects[id])return false;
    db.current=id;return persist(false);
  }

  /* ---------- sao lưu / khôi phục (.json) ---------- */
  const BACKUP_APP='sitech3d-checklist';
  function exportBackup(){
    return {app:BACKUP_APP,backup:1,exported:new Date().toISOString(),
      projects:Object.entries(db.projects).map(([id,p])=>{
        const c=clone(p.content);delete c.textBase;
        return {id,name:p.name,created:p.created,updated:p.updated,content:c,state:p.state};
      })};
  }
  const validProject=p=>isObj(p)&&typeof p.id==='string'&&isObj(p.content)&&Array.isArray(p.content.tabs);
  /* Kiểm tra file, trả về danh sách công trình trong file (kèm cờ đã có trên máy). */
  function readBackup(obj){
    if(!isObj(obj)||obj.app!==BACKUP_APP||obj.backup!==1||!Array.isArray(obj.projects))
      throw Error('File không phải bản sao lưu của Checklist SiTECH 3D.');
    const list=obj.projects.filter(validProject);
    if(!list.length)throw Error('File sao lưu không có công trình nào.');
    return list.map(p=>({id:p.id,name:text(p.name,120)||'Công trình',updated:p.updated,exists:!!db.projects[p.id]}));
  }
  /* Trùng id → thay thế, id mới → thêm. */
  function importBackup(obj){
    readBackup(obj);
    /* Công trình trống tự tạo khi mở app lần đầu (chưa có kết quả, chưa từng sửa) → bỏ, để không trùng tên. */
    for(const [id,p] of Object.entries(db.projects))
      if(p.updated===p.created&&Object.keys(p.state).every(k=>k==='version'))delete db.projects[id];
    for(const p of obj.projects.filter(validProject))
      db.projects[p.id]=upgrade({name:p.name,created:p.created,updated:p.updated,content:clone(p.content),state:clone(p.state||{})});
    if(!db.projects[db.current])db.current=projects()[0].id;
    return persist(false);
  }

  const api={
    get content(){return content},get state(){return state},
    steps,findTopic,findItem,setValue,pref,setPref,excelInput,splitInput,excelValue,
    addTopic,updateTopic,removeTopic,moveTopic,
    addItem,updateItem,removeItem,moveItem,
    addTodo,updateTodo,removeTodo,
    resetProgress,restoreDefaults,toExcelState,importExcel,
    snapshot,undo,get canUndo(){return !!snap},
    projects,currentProject,createProject,renameProject,deleteProject,switchProject,
    exportBackup,readBackup,importBackup,
    ready,flush,get stale(){return stale},get backend(){return idb?'indexeddb':'localStorage'}
  };
  return api;
})();
