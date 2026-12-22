/* Lớp dữ liệu của checklist: Content (cấu trúc: tab → topic → item → todo) và
 * State (tiến độ). Cấu trúc chi tiết: xem chú thích đầu checklist-data.js.
 * UI chỉ đọc/ghi qua Store, không đụng trực tiếp localStorage.
 */
const Store=(()=>{
  const CONTENT_KEY='sitech3d-checklist-content-v3';
  const STATE_KEY='sitech3d-checklist-v1';
  const clone=o=>JSON.parse(JSON.stringify(o));
  const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
  const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
  const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const text=(v,max=400)=>String(v??'').trim().slice(0,max);

  let state=read(STATE_KEY)||{};
  let content=read(CONTENT_KEY);
  const valid=c=>c&&c.version===3&&Array.isArray(c.tabs)&&c.tabs.length===DEFAULT_CONTENT.tabs.length;
  const fresh=!valid(content);
  if(fresh)content=clone(DEFAULT_CONTENT);

  /* Chỉ thay gợi ý mặc định cũ. Giữ nội dung tùy chỉnh và ghi chú trong State. */
  if(!fresh){
    const previousHints={
      "0-0-0": "Bản vẽ đã nhận: loại · số tờ · tên file. VD: 平面 2 tờ, 縦断 1, 横断 12",
      "0-0-1": "Số file đã đổi sang .sfc · file lỗi (nếu có)",
      "0-0-2": "Bản vẽ đã nhập · bản vẽ còn thiếu",
      "0-0-3": "Tên file đã đặt. VD: 250304_01_工事名.tsx",
      "0-0-4": "Tên file sim/csv · số mốc đã nhập",
      "0-0-5": "Bản vẽ nào căn theo kích thước nào. VD: 横断 theo khoảng cách cọc 20 m",
      "0-0-6": "Đã căn theo: tọa độ sim / とんぼ / bản vẽ tuyến / bảng tính tuyến",
      "0-1-0": "Tài liệu đối chiếu · sai số lớn nhất (mm). VD: bảng tọa độ tờ 2, lớn nhất 3 mm tại IP2",
      "0-1-1": "Mốc đã đối chiếu · sai số (mm). VD: KBM1 2 mm, KBM2 1 mm",
      "0-1-2": "Tuyến & phạm vi đã xác nhận với Main (ai, ngày)",
      "0-2-0": "Khoảng đã đo → tỷ lệ ngang. VD: 20 m = 1/500",
      "0-2-1": "Vạch đã đo → tỷ lệ đứng. VD: 1 m = 1/100",
      "0-3-0": "Cọc lệch · cao độ trắc ngang / trắc dọc. VD: No.5 12.350 / 12.345",
      "0-3-1": "Cọc lệch · FH ghi / FH đo",
      "0-3-2": "Số chỗ 寸法照査 báo lệch · cọc nào",
      "0-3-dim": "Kích thước đã tự đo: cọc · vị trí · giá trị ghi / đo",
      "0-3-manual": "Độ dốc đã tự đo: cọc · vị trí · giá trị ghi / đo",
      "0-3-3": "Cọc có độ dốc mặt đường không khớp sơ đồ siêu cao",
      "0-3-4": "Ghi chú cao độ đã đo: cọc · giá trị ghi / đo",
      "0-3-5": "Căn cứ chọn chế độ. VD: hướng lý trình trên bình đồ",
      "0-4-0": "Số chỗ 寸法照査 báo lệch · vị trí",
      "0-4-dim": "Kích thước đã tự đo: vị trí · giá trị ghi / đo",
      "0-4-manual": "Cao độ đã tự đo: vị trí · giá trị ghi / đo",
      "0-4-1": "Công trình đã đối chiếu (tường chắn…) · chỗ lệch",
      "1-0-0": "Mốc đã đối chiếu · tài liệu tham chiếu",
      "1-0-1": "Tên đã đặt. VD: 〇〇線 (8 ký tự)",
      "1-0-3": "R, A đã nhập · nguồn số liệu",
      "1-0-4": "Sai số lớn nhất (mm) · tại yếu tố / cọc nào",
      "1-0-10": "Vị trí đã đặt Break · tên cọc trước / sau",
      "1-2-3": "Cọc lệch · cao độ tính / cao độ trên trắc dọc",
      "1-2-4": "Điểm đổi đã kẻ dóng để so · chỗ lệch",
      "1-4-0": "Cọc đã chọn để lập · lớp đã kiểm",
      "1-8-5": "Cọc đã thêm tại chỗ đổi hình dạng · lý do",
      "1-8-7": "Chỗ bất thường đã chụp · đã hỏi ai"
    };
    for(const tab of DEFAULT_CONTENT.tabs)for(const topic of tab.topics){
      const saved=findTopic(topic.id);
      if(!saved)continue;
      for(const item of topic.items){
        const prev=previousHints[topic.id+'-'+item.key];
        if(!prev)continue;
        const target=saved.items.find(i=>i.key===item.key);
        if(target?.memoHint===prev)target.memoHint=item.memoHint;
      }
    }
  }
  /* Migration v1 → v2: kết quả cũ của bước tự kiểm chỉ là true/false. */
  if(!state.version){
    for(const t of DEFAULT_CONTENT.tabs[1].topics)for(const it of t.items){
      const id=t.id+'-'+it.key;
      if(state[id]===true){state[id+':1']='〇';delete state[id]}
    }
    if(['〇','差異有','要相談','-'].includes(state['0-3-5'])){state.oldMode=state['0-3-5'];delete state['0-3-5']}
    state.version=2;
  }
  /* Migration v2 → v3: mục tùy chỉnh "custom:<bước>" chuyển vào Content. */
  if(state.version<3){
    for(const k of Object.keys(state)){
      if(!k.startsWith('custom:'))continue;
      const topic=fresh?findTopic('1-'+k.slice(7)):null;
      if(topic)for(const it of state[k]||[])topic.items.push(customItem(it));
      delete state[k];
    }
    state.version=3;
  }
  write(STATE_KEY,state);write(CONTENT_KEY,content);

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
  const saveContent=()=>write(CONTENT_KEY,content);
  const saveState=()=>write(STATE_KEY,state);
  function setValue(key,value){
    if(value===undefined||value==='')delete state[key];else state[key]=value;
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
      flow:'Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo.'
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
  function addItem(topicId,data){
    const topic=findTopic(topicId);if(!topic)return null;
    const item={key:uid('x'),vi:text(data.vi),ja:text(data.ja),todos:[]};
    if(text(data.tip,600))item.tip=text(data.tip,600);
    if(text(data.group))item.group=text(data.group);
    if(text(data.memoHint,300))item.memoHint=text(data.memoHint,300);
    topic.items.push(item);saveContent();
    return item;
  }
  function updateItem(topicId,key,data){
    const item=findItem(topicId,key);if(!item)return;
    item.vi=text(data.vi)||item.vi;
    item.ja=text(data.ja);
    item.tip=text(data.tip,600)||undefined;
    item.group=text(data.group)||undefined;
    item.memoHint=text(data.memoHint,300)||undefined;
    saveContent();
  }
  function removeItem(topicId,key){
    const topic=findTopic(topicId);if(!topic)return;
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
    item.todos=(item.todos||[]).filter(t=>t.id!==todoId);saveContent();
  }

  /* ---------- reset / khôi phục ---------- */
  function resetProgress(tabIndex){
    for(const k of Object.keys(state)){
      if(k.startsWith(tabIndex+'-')||(tabIndex===0&&k==='oldMode'))delete state[k];
    }
    for(const t of content.tabs[tabIndex].topics)for(const it of t.items)for(const td of it.todos||[])td.done=false;
    saveState();saveContent();
  }
  function restoreDefaults(tabIndex){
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
      if(tabIndex)out['custom:'+topic.id.split('-')[1]]=extra.map(i=>({key:i.key,vi:i.vi,ja:i.ja||'独自'}));
      else skipped.push(topic.vi+': '+extra.length+' mục tự thêm');
    }
    return {state:out,skipped};
  }
  /* Nhận kết quả readChecklistFile: thay tiến độ của các bước có trong mẫu và mục tùy chỉnh của chúng. */
  function importExcel(books){
    for(const {tab,state:incoming} of books){
      const keys=builtinKeys(tab);
      const builtinIds=new Set(DEFAULT_CONTENT.tabs[tab].topics.flatMap(t=>[t.id,t.review?.id]).filter(Boolean));
      for(const k of Object.keys(state)){
        if(builtinIds.has(k.split('-').slice(0,2).join('-'))||(!tab&&k==='oldMode'))delete state[k];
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

  return {
    get content(){return content},get state(){return state},
    steps,findTopic,findItem,setValue,
    addTopic,updateTopic,removeTopic,moveTopic,
    addItem,updateItem,removeItem,moveItem,
    addTodo,updateTodo,removeTodo,
    resetProgress,restoreDefaults,toExcelState,importExcel
  };
})();
