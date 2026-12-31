/* Chỉ dùng cho tab データチェック. Khóa byItem là topic.id + '-' + item.key
 * của bước lập, dùng chung với bước kiểm. Không lưu thuật ngữ vào công trình.
 * Thao tác SiTECH 3D: https://qa.kentem.jp/--668e844cca3a31001c990118
 * Đứt lý trình: https://qa.kentem.jp/--6a265722c322fb8f3e9fd39d
 * Điều kiện và thông số kiểm tra theo checklist, các số trong ví dụ chỉ để minh họa.
 */
const CHECKLIST_TERMS={
  terms:{
    control:{
      ja:'基準点',vi:'Mốc khống chế',
      description:'Điểm đã biết tọa độ, dùng làm chuẩn để xác định vị trí công trình.',
      example:'Chọn mốc trong danh sách tọa độ của SiTECH 3D. So tên mốc và từng giá trị X, Y với bảng tọa độ gốc.',
      note:'Khi nhập tay, dễ đảo X và Y hoặc bỏ sót dấu âm.'
    },
    alignment:{
      ja:'線形・要素',vi:'Tuyến và các yếu tố tuyến',
      description:'Trên bình đồ, tuyến được ghép từ các yếu tố như đoạn thẳng, cung tròn và đường cong chuyển tiếp.',
      example:'Nếu thi công bắt đầu giữa một cung tròn, tìm cả yếu tố nối vào đầu cung khi xác định phạm vi lập tuyến.',
      note:'Một yếu tố có thể đi qua nhiều cọc. Lấy thêm một yếu tố khác với lấy thêm một cọc.'
    },
    parameters:{
      ja:'半径・パラメータ',vi:'Bán kính R và tham số A',
      description:'R là bán kính cung tròn. A là tham số của đường cong chuyển tiếp clothoid.',
      example:'Trong phần nhập tuyến, chọn từng đoạn cong rồi so R của cung tròn và A của đoạn chuyển tiếp với dòng tương ứng trong bảng tính tuyến.'
    },
    coordinates:{
      ja:'線形計算書・要素座標・測点座標',vi:'Bảng tính tuyến và tọa độ tính được',
      description:'Bảng tính tuyến ghi các thông số và tọa độ thiết kế. Kết quả tính của phần mềm có tọa độ tại các điểm của yếu tố tuyến và tại các cọc.',
      example:'Trong 計算結果, tìm đúng điểm đầu cung hoặc cọc cần kiểm. So tọa độ với bảng tính hoặc bản vẽ tuyến, giữ sai lệch trong ±1 mm.',
      note:'Nếu bảng ghi bằng mét, 1 mm tương ứng 0,001 m.'
    },
    overlay:{
      ja:'線形確認・平面図',vi:'Kiểm tra tuyến trên bình đồ',
      description:'線形確認 cho phép xem tuyến đã tính chồng lên bản vẽ mặt bằng.',
      example:'Phóng to chỗ tiếp giáp giữa đường thẳng và cung tròn. So vị trí tim tuyến và các cọc trên hai lớp hiển thị.'
    },
    station:{
      ja:'測点・追加距離',vi:'Cọc và khoảng cách cộng dồn',
      description:'測点 là vị trí được đặt tên trên tuyến. 追加距離 là chiều dài cộng dồn dọc tuyến từ gốc tính đến vị trí đó.',
      example:'Hai cọc có 追加距離 lần lượt là 120,000 m và 132,500 m thì cách nhau 12,500 m dọc tuyến.',
      note:'Kiểm tra cả tên cọc và khoảng cách cộng dồn, nhất là tại chỗ đứt lý trình.'
    },
    naming:{
      ja:'測点名・測点名形式',vi:'Tên cọc và định dạng tên cọc',
      description:'Tên cọc là ký hiệu ghi trên hồ sơ. Định dạng quy định cách phần mềm thể hiện ký hiệu đó, chẳng hạn 2NO hoặc KNO.',
      example:'Chọn một cọc trên bản vẽ, tìm cùng vị trí trong kết quả tính và so cách ghi tên, kể cả phần lẻ sau dấu +.'
    },
    arc:{
      ja:'単円・役杭・SP・MC',vi:'Đường cong tròn đơn và cọc chủ yếu',
      description:'単円 là một cung tròn có bán kính không đổi. 役杭 đánh dấu các điểm đặc trưng của tuyến. Cọc giữa cung có thể được ghi là SP hoặc MC tùy hồ sơ.',
      example:'Nếu bản vẽ ghi MC ở giữa cung, kiểm tra tên cọc tại đúng điểm đó trong SiTECH 3D.',
      note:'Cọc giữa cung nằm trên tuyến. MC ở đây là ký hiệu cọc, khác với MC trong MC/MG.',
      diagram:'arc'
    },
    stationBreak:{
      ja:'ブレーキ',vi:'Đứt lý trình (Break)',
      description:'Tại cùng một vị trí trên tuyến, cách đánh số cọc chuyển từ lý trình cũ sang lý trình mới.',
      example:'Nếu bản vẽ ghi No.3+19.5 trùng No.4, nhập cặp tên này ở ブレーキ設定. Kiểm tra lại các cọc và điểm đổi dốc phía sau.',
      note:'Tên cọc thay đổi tại chỗ nối trong khi tuyến vẫn liên tục.'
    },
    dam:{
      ja:'堰堤・右左（±）測点',vi:'Cọc trái và phải của đập',
      description:'Các cọc hai phía của điểm chuẩn có thể phân biệt bằng dấu cộng và trừ trong tên cọc.',
      example:'Tìm điểm chuẩn trên bình đồ đập, chọn lần lượt hai cọc hai bên trong SiTECH 3D rồi kiểm tra tên và dấu theo bản vẽ.',
      note:'Dùng quy ước trái, phải và dấu của chính hồ sơ đang kiểm.'
    },
    gradePoint:{
      ja:'縦断変化点',vi:'Điểm đổi dốc trên trắc dọc',
      description:'Vị trí hai đoạn có độ dốc dọc khác nhau gặp nhau, xác định bằng lý trình và cao độ.',
      example:'Tại chỗ tuyến chuyển từ lên dốc sang xuống dốc, đối chiếu lý trình và cao độ điểm đổi dốc đã nhập với trắc dọc.',
      note:'Khi có đường cong đứng, cao độ tại giao điểm hai đường dốc có thể khác cao độ trên đường cong.'
    },
    vertical:{
      ja:'バーチカル・VCL・VCR',vi:'Đường cong đứng',
      description:'Đường cong đứng nối êm hai đoạn dốc dọc. VCL là chiều dài đường cong đứng, VCR là bán kính đường cong đứng.',
      example:'Khi bản vẽ ghi VCL, đối chiếu giá trị đó với ô chiều dài. Nếu đường cong cắt ranh giới thi công, kiểm tra cả điểm đầu và điểm cuối đường cong.',
      note:'Phân biệt VCL với VCR khi nhập số liệu.',
      diagram:'vertical'
    },
    elevation:{
      ja:'計画高・FH・計画高確認',vi:'Cao độ thiết kế và cách kiểm tra',
      description:'計画高 là cao độ thiết kế tại một lý trình. FH chỉ cao độ hoàn thiện theo điểm chuẩn ghi trên bản vẽ.',
      example:'Trong 計画高確認, chọn đúng cọc rồi so cao độ tính được với số ghi trên trắc dọc tại cùng vị trí.',
      note:'Phân biệt cao độ thiết kế với cao độ địa hình hiện trạng (地盤高).'
    },
    widening:{
      ja:'片勾配・拡幅',vi:'Siêu cao và mở rộng',
      description:'片勾配 diễn tả độ dốc ngang về một phía. 拡幅 là phần tăng bề rộng. Hai đại lượng có thể thay đổi theo lý trình.',
      example:'Dóng thẳng đứng từ điểm bắt đầu thay đổi siêu cao hoặc mở rộng xuống hàng lý trình trên trắc dọc. So với cọc đã nhập trong SiTECH 3D.',
      note:'Kiểm tra riêng từng điểm thay đổi vì chúng có thể nằm ở các lý trình khác nhau.'
    },
    layer:{
      ja:'計画層・構築形状',vi:'Lớp thiết kế và hình dạng đã dựng',
      description:'計画層 dùng để tổ chức dữ liệu thiết kế. 構築形状 là hình dạng cụ thể của bộ phận được dựng trong lớp.',
      example:'Ở cọc mẫu, lần lượt hiển thị các lớp mặt đường, rãnh và móng theo hồ sơ. So hình dạng, kích thước và độ dốc với trắc ngang.'
    },
    detail:{
      ja:'構造図',vi:'Bản vẽ kết cấu',
      description:'Bản vẽ chi tiết của một cấu kiện, thể hiện kích thước và hình dạng cần dựng.',
      example:'Chọn rãnh chữ U đã dựng. So chiều rộng, chiều cao và chiều dày thành với các kích thước ghi trên chi tiết rãnh.',
      note:'Nếu kích thước ghi và hình vẽ mâu thuẫn, hỏi lại trước khi sửa dữ liệu.'
    },
    offset:{
      ja:'離れ・比高',vi:'Khoảng cách ngang và chênh cao',
      description:'離れ xác định vị trí theo phương ngang. 比高 là chênh lệch cao độ theo phương đứng so với điểm chuẩn của mặt cắt.',
      example:'Khi lấy CL và FH làm chuẩn, một điểm cách tim 3 m về bên phải và thấp hơn FH 0,20 m có chênh cao −0,20 m.',
      note:'Kiểm tra đúng điểm chuẩn và phía của điểm. Khoảng cách ngang khác chiều dài đo dọc mái dốc.',
      diagram:'offset'
    },
    datum:{
      ja:'中心線（CL）・計画高（FH）',vi:'Tim tuyến và cao độ hoàn thiện',
      description:'CL là tim tuyến để xác định vị trí ngang. FH là cao độ thiết kế dùng làm chuẩn cao độ theo bản vẽ.',
      example:'Nếu FH tại cọc là 25,300 m và đáy lớp thấp hơn FH 0,200 m, cao độ đáy lớp ở điểm đó là 25,100 m.',
      note:'Xác định vị trí ghi FH trên mặt cắt trước khi tính chênh cao.'
    },
    callout:{
      ja:'旗揚げ・旗揚げ高さ',vi:'Chú dẫn và cao độ ghi trên bản vẽ',
      description:'旗揚げ là chú dẫn có đường dóng chỉ vào một vị trí. 旗揚げ高さ là trị số cao độ ghi cho vị trí đó.',
      example:'Lần theo đầu mũi tên đến mép rãnh, chọn đúng điểm trên hình đã dựng rồi so cao độ. Trên bình đồ, chú dẫn có thể chỉ tên cọc.',
      note:'Hai đầu một cấu kiện có thể có cao độ khác nhau.'
    },
    development:{
      ja:'展開図・管底縦断図',vi:'Bản vẽ chi tiết cấu kiện và trắc dọc đáy cống',
      description:'展開図 trải hạng mục theo chiều dài để thể hiện các đoạn và chỗ đổi hình dạng. 管底縦断図 thể hiện cao độ đáy trong của ống hoặc cống dọc tuyến.',
      example:'Tìm vị trí tường đổi chiều cao trên bản vẽ chi tiết cấu kiện rồi kiểm tra cọc tương ứng. Với cống, đối chiếu cao độ đáy tại cùng lý trình trên trắc dọc đáy cống.',
      note:'Phân biệt đáy trong của cống với đáy móng.'
    },
    tilt:{
      ja:'水平長・転び',vi:'Chiều dài ngang và độ lệch của cạnh đứng',
      description:'水平長 là hình chiếu ngang của cạnh. 転び ở đây là độ lệch ngang giữa hai đầu cạnh đứng trên cùng một mặt cắt.',
      example:'Với dữ liệu MC/MG, chọn cạnh đứng của tường. Tại 水平長, đặt độ lệch ngang 10 mm (0,010 m).',
      note:'Đo ngang trong một mặt cắt. Khoảng cách dọc tuyến giữa hai cọc thay W断面 là phép kiểm riêng.',
      diagram:'tilt'
    },
    sections:{
      ja:'規定断面・任意点',vi:'Mặt cắt tiêu chuẩn và cọc bổ sung',
      description:'規定断面 là mặt cắt tại cọc quy định trong hồ sơ. 任意点 là vị trí được chọn thêm để thể hiện hình dạng giữa các cọc.',
      example:'Khi bề rộng thay đổi giữa hai cọc trên trắc ngang, thêm cọc tại chỗ thay đổi và kiểm tra kích thước, độ dốc với hai cọc liền kề.'
    },
    addedLayer:{
      ja:'追加・変化する計画層',vi:'Lớp mới và lớp thay đổi',
      description:'Lớp mới được thêm sau khi lập cọc mẫu. Lớp thay đổi có kích thước hoặc độ dốc biến đổi theo cọc.',
      example:'Sau khi sao chép cọc mẫu, kiểm tra lớp tường chắn mới xuất hiện và bề rộng lớp mặt tại đoạn mở rộng.'
    },
    category:{
      ja:'横断種別',vi:'Loại bộ phận trên mặt cắt',
      description:'Thuộc tính dùng để phân loại phần hình học của mặt cắt theo bộ phận công trình.',
      example:'Chọn phần rãnh trên trắc ngang và kiểm tra 横断種別 có đúng là 側溝 (rãnh) theo thiết kế không.',
      note:'Phân biệt loại bộ phận với tên lớp thiết kế.'
    },
    connection:{
      ja:'構成点・構成点接続',vi:'Điểm cấu thành và kết nối giữa các mặt cắt',
      description:'構成点 là các điểm tạo nên đường bao của hình. 構成点接続 nối những điểm tương ứng ở các mặt cắt kế tiếp.',
      example:'Trong TS出来形設定, lần theo mép trên và đáy rãnh qua hai cọc để phát hiện chỗ nối chéo hoặc thiếu đường nối.',
      diagram:'connection'
    },
    ts:{
      ja:'TS出来形設定',vi:'Thiết lập kiểm tra hoàn công bằng máy toàn đạc',
      description:'TS là máy toàn đạc điện tử. Trong bước này, dùng màn hình thiết lập dữ liệu kiểm tra hình học sau thi công để xem các điểm đã nối.',
      example:'Mở TS出来形設定, chọn 構成点接続 rồi kiểm tra cặp mặt cắt trước và sau nơi rãnh thay đổi kích thước.'
    },
    normal:{
      ja:'法面・直交',vi:'Mái taluy và quan hệ vuông góc',
      description:'法面 là mặt mái dốc đào hoặc đắp. 直交 nghĩa là hai hướng giao nhau tạo góc vuông.',
      example:'Tại chỗ một bộ phận giao với mái taluy, xem hướng của hai đối tượng trong mô hình và đối chiếu với chi tiết thiết kế.'
    },
    change:{
      ja:'形状変化点・変化測点',vi:'Điểm đổi hình dạng và cọc tương ứng',
      description:'Vị trí bộ phận thay đổi hình dạng hoặc kích thước và cọc được tạo tại vị trí đó.',
      example:'Khi lớp mặt hẹp lại cạnh hố ga, tìm đầu đoạn thu hẹp trên bình đồ và kiểm tra cọc tạo bằng 断面変化点作成.'
    },
    view:{
      ja:'３Dビュー',vi:'Chế độ xem mô hình 3D',
      description:'Xem liên tục nhiều mặt cắt để nhận ra chỗ lõm, nhô hoặc xoắn bất thường giữa các cọc.',
      example:'Xoay mô hình theo hướng tuyến, lần theo mép mái taluy. Nếu thấy mái đột ngột thụt vào, xác định hai cọc ở hai đầu đoạn đó.'
    },
    grade:{
      ja:'縦断勾配・横断勾配',vi:'Độ dốc dọc và độ dốc ngang',
      description:'Độ dốc dọc thể hiện thay đổi cao độ theo chiều tuyến. Độ dốc ngang thể hiện thay đổi cao độ theo bề ngang mặt cắt.',
      example:'Để so với kết quả tính trắc dọc, chọn cùng một mép của hình ở hai cọc liên tiếp rồi kiểm tra độ dốc dọc đoạn nối.'
    },
    kink:{
      ja:'折れ点・ねじれ',vi:'Điểm gãy và hiện tượng xoắn mặt',
      description:'折れ点 là nơi tuyến đổi hướng đột ngột. ねじれ là hiện tượng mặt bị vặn giữa các mặt cắt.',
      example:'Tạo cọc ngay trước và sau chỗ gãy của tuyến rãnh. Xem 3D và lần theo hai mép rãnh qua chỗ gãy để tìm chỗ xoắn.',
      note:'Phân biệt điểm gãy trên bình đồ với điểm đổi dốc trên trắc dọc.'
    },
    doubleSection:{
      ja:'W断面',vi:'Mặt cắt kép',
      description:'Hai mặt cắt tại cùng một lý trình biểu diễn hình dạng phía trước và phía sau chỗ thay đổi đột ngột.',
      example:'Khi tường đổi tiết diện tại một cọc, xem cả hai phía của W断面. Kiểm tra kết nối giữa các hình dạng giống nhau.',
      note:'Với dữ liệu MC/MG, áp dụng mục kiểm riêng về hai cọc cách nhau 10 mm dọc tuyến.'
    },
    machines:{
      ja:'MC/MG（マシンコントロール・マシンガイダンス）',vi:'Dữ liệu điều khiển và hướng dẫn máy thi công',
      description:'MC dùng dữ liệu thiết kế để điều khiển bộ phận công tác của máy. MG hiển thị thông tin hướng dẫn cho người vận hành.',
      example:'Khi chuẩn bị dữ liệu máy từ SiTECH 3D, kiểm tra riêng vị trí các cọc trên tuyến và các cạnh đứng trên từng mặt cắt.'
    },
    spacing:{
      ja:'W断面ではなく10mm離れで測点を作成',vi:'Hai cọc cách nhau 10 mm dọc tuyến',
      description:'Với dữ liệu MC/MG, thay hai mặt cắt cùng lý trình của W断面 bằng hai cọc riêng, cách nhau 10 mm theo chiều tuyến.',
      example:'Trong danh sách cọc, hai giá trị 追加距離 là 100,000 m và 100,010 m chênh nhau 0,010 m, tức 10 mm.',
      note:'Đo dọc tuyến giữa hai cọc. 水平長 dùng cho độ lệch ngang của một cạnh đứng trong cùng mặt cắt.',
      diagram:'spacing'
    }
  },
  byItem:{
    '1-0-0':['control'],
    // 1-0-1 chỉ nêu giới hạn độ dài tên công trường và tên tuyến.
    '1-0-2':['alignment'],
    '1-0-3':['parameters','alignment'],
    '1-0-4':['coordinates','alignment','station'],
    '1-0-5':['overlay','alignment'],
    '1-0-6':['naming','station'],
    '1-0-7':['naming'],
    '1-0-8':['alignment','naming'],
    '1-0-9':['arc'],
    '1-0-10':['stationBreak','station'],
    '1-0-11':['dam'],

    '1-2-0':['gradePoint','vertical'],
    '1-2-1':['gradePoint','vertical'],
    '1-2-2':['stationBreak','gradePoint','station'],
    '1-2-3':['elevation'],
    '1-2-4':['widening'],

    '1-4-0':['layer','grade'],
    '1-4-1':['detail'],
    '1-4-2':['offset','datum','layer'],
    '1-4-3':['layer'],
    '1-4-4':['callout','layer'],
    '1-4-5':['callout','development'],
    '1-4-6':['tilt','machines'],

    '1-6-0':['addedLayer','sections','widening'],
    '1-6-1':['detail'],
    '1-6-2':['offset','datum','addedLayer'],
    '1-6-3':['layer','sections'],
    '1-6-4':['callout','layer'],
    '1-6-5':['callout','development'],
    '1-6-6':['tilt','machines'],

    '1-8-0':['sections','grade'],
    '1-8-1':['category'],
    '1-8-2':['offset','datum','layer'],
    '1-8-3':['connection','ts','doubleSection'],
    '1-8-4':['normal'],
    '1-8-5':['change','sections'],
    '1-8-6':['callout','change'],
    '1-8-7':['view','normal'],
    '1-8-8':['grade'],
    '1-8-9':['widening','station'],
    '1-8-10':['development','change'],
    '1-8-11':['callout','development'],
    '1-8-12':['vertical','elevation'],
    '1-8-13':['kink','station'],
    '1-8-14':['kink','connection'],
    '1-8-15':['spacing','doubleSection','machines'],
    '1-8-16':['tilt','machines']
  },

  // Sơ đồ minh họa, không theo tỷ lệ. Chỉ chứa SVG tĩnh.
  diagrams:{
    arc:`<svg viewBox="0 0 340 125" role="img" aria-label="SP hoặc MC là cọc giữa cung tròn, nằm trên tuyến giữa đầu cung và cuối cung.">
      <path d="M16 115 50 81M290 81 324 115" stroke="var(--ink)" stroke-width="2.5"/>
      <path d="M50 81 A169.7 169.7 0 0 1 290 81" fill="none" stroke="var(--blue)" stroke-width="4"/>
      <g stroke="var(--ink)" stroke-width="2" fill="var(--mint)">
        <circle cx="50" cy="81" r="5"/><circle cx="290" cy="81" r="5"/><circle cx="170" cy="31.3" r="6" fill="var(--yellow)"/>
      </g>
      <g text-anchor="middle"><text x="170" y="17" font-weight="700">SP / MC</text>
      <text x="170" y="60">Cọc giữa cung</text><text x="89" y="103">Đầu cung</text><text x="249" y="103">Cuối cung</text></g>
    </svg>`,
    vertical:`<svg viewBox="0 0 340 153" role="img" aria-label="Đường cong đứng nối hai đoạn dốc. VCL được đo theo chiều lý trình giữa đầu và cuối đường cong.">
      <g fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 4">
        <path d="M70 76 170 26 270 76M70 76V139M270 76V139"/>
      </g>
      <path d="M12 105 70 76M270 76 328 105" stroke="var(--ink)" stroke-width="2.5"/>
      <path d="M70 76 Q170 26 270 76" fill="none" stroke="var(--blue)" stroke-width="4"/>
      <g stroke="var(--ink)" stroke-width="1.6" fill="var(--mint)">
        <circle cx="70" cy="76" r="4"/><circle cx="270" cy="76" r="4"/><circle cx="170" cy="26" r="4" fill="var(--yellow)"/>
        <path d="M70 129H270M78 125 70 129 78 133M262 125 270 129 262 133" fill="none"/>
      </g>
      <g text-anchor="middle"><text x="170" y="15">Điểm đổi dốc</text><text x="170" y="78">Đường cong đứng</text>
      <text x="170" y="120" font-weight="700">VCL</text></g>
    </svg>`,
    offset:`<svg viewBox="0 0 340 154" role="img" aria-label="Trên trắc ngang, điểm P nằm bên phải tim CL 3 m và thấp hơn FH 0,20 m.">
      <path d="M50 24V142M18 74H318M240 35V129" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/>
      <path d="M50 74 240 124" stroke="var(--blue)" stroke-width="3"/>
      <path d="M50 42H240M58 38 50 42 58 46M232 38 240 42 232 46M240 74V124M236 82 240 74 244 82M236 116 240 124 244 116" stroke="var(--ink)" stroke-width="1.6" fill="none"/>
      <g stroke="var(--ink)" stroke-width="1.7" fill="var(--yellow)"><circle cx="50" cy="74" r="4.5"/><circle cx="240" cy="124" r="4.5"/></g>
      <text x="40" y="18" font-weight="700">CL</text><text x="12" y="66" font-weight="700">FH</text>
      <text x="145" y="32" text-anchor="middle">Ngang 3 m</text>
      <text x="252" y="95">Chênh cao</text><text x="252" y="114">−0,20 m</text><text x="235" y="146" font-weight="700">P</text>
    </svg>`,
    connection:`<svg viewBox="0 0 340 156" role="img" aria-label="Nối từng mép và từng góc đáy rãnh ở cọc trước với điểm tương ứng ở cọc sau.">
      <path d="M34 72 151 24V82L34 130ZM142 72 259 24V82L142 130Z" fill="var(--blue-soft)"/>
      <path d="M34 130 151 82H259L142 130Z" fill="var(--mint-soft)"/>
      <path d="M34 72 151 24M34 130 151 82M142 72 259 24M142 130 259 82" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 3"/>
      <path d="M34 72V130H142V72 M151 24V82H259V24" fill="none" stroke="var(--ink)" stroke-width="2.3"/>
      <g fill="var(--yellow)" stroke="var(--ink)" stroke-width="1.5">
        <circle cx="34" cy="72" r="4"/><circle cx="34" cy="130" r="4"/><circle cx="142" cy="130" r="4"/><circle cx="142" cy="72" r="4"/>
        <circle cx="151" cy="24" r="4"/><circle cx="151" cy="82" r="4"/><circle cx="259" cy="82" r="4"/><circle cx="259" cy="24" r="4"/>
      </g>
      <text x="88" y="150" text-anchor="middle">Cọc trước</text><text x="205" y="17" text-anchor="middle">Cọc sau</text>
      <text x="209" y="131">Đường nối</text><path d="M244 115 232 96" fill="none" stroke="var(--blue)" stroke-width="1.5"/>
    </svg>`,
    spacing:`<svg viewBox="0 0 340 142" role="img" aria-label="Hai cọc tại 100,000 m và 100,010 m, cách nhau 10 mm dọc tuyến.">
      <path d="M16 82H324L314 76M324 82 314 88" fill="none" stroke="var(--blue)" stroke-width="3"/>
      <path d="M91 29V104M249 29V104M91 45H249M99 41 91 45 99 49M241 41 249 45 241 49" stroke="var(--ink)" stroke-width="1.7" fill="none"/>
      <g stroke="var(--ink)" stroke-width="2" fill="var(--yellow)"><circle cx="91" cy="82" r="5"/><circle cx="249" cy="82" r="5"/></g>
      <g text-anchor="middle"><text x="170" y="27" font-weight="700">10 mm dọc tuyến</text>
      <text x="91" y="124">100,000 m</text><text x="249" y="124">100,010 m</text></g>
    </svg>`,
    tilt:`<svg viewBox="0 0 340 173" role="img" aria-label="Trong cùng một mặt cắt, hai đầu cạnh đứng lệch nhau 10 mm theo phương ngang tại 水平長.">
      <path d="M146 39V150M188 39V150" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/>
      <path d="M35 150H146L188 77H300" stroke="var(--blue)" stroke-width="3" fill="none"/>
      <path d="M146 50H188M154 46 146 50 154 54M180 46 188 50 180 54" stroke="var(--ink)" stroke-width="1.7" fill="none"/>
      <g stroke="var(--ink)" stroke-width="2" fill="var(--yellow)"><circle cx="146" cy="150" r="5"/><circle cx="188" cy="77" r="5"/></g>
      <text x="167" y="25" text-anchor="middle" font-weight="700">10 mm theo phương ngang</text>
      <text x="12" y="102">Phương đứng</text><text x="202" y="122">Cạnh đã chỉnh</text>
      <path d="M113 98H143M197 116H170" fill="none" stroke="var(--ink)" stroke-width="1.3"/>
    </svg>`
  }
};
