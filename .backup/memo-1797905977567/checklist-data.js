/* Nội dung MẶC ĐỊNH của checklist (sinh từ 2 file Excel gốc).
 * Đây chỉ là dữ liệu khởi tạo: khi người dùng thêm/sửa/xóa, bản đã chỉnh được lưu
 * trong localStorage (xem checklist-store.js). Sửa file này không ghi đè bản đã chỉnh.
 *
 * Cấu trúc dữ liệu
 * ─────────────────────────────────────────────────────────────────────────────
 * Content  { version, tabs: Tab[] }
 * Tab      { id, mode:'status'|'rounds', title, heading, ja, sub, topics: Topic[] }
 *            mode 'status' = 図面照査: mỗi mục chọn 〇 / 差異有 / 要相談 / -
 *            mode 'rounds' = データチェック: tự kiểm 3 lần + người KT kiểm 3 lần
 * Topic    { id, builtin?, who:'me'|'chk', vi, ja, short?, flow?, items: Item[],
 *            review?: { id, vi, ja, short?, flow? } }   ← chỉ có ở tab 'rounds'
 *            id có dạng "<tabIndex>-<khóa>" (vd "1-4", "0-u1k2"), không chứa thêm "-".
 * Item     { key, vi, ja, tip?, group?, memoHint?, choices?, hideIf?, gate?, todos: Todo[] }
 *            memoHint: gợi ý cần ghi gì vào ô ghi chú (hiện làm placeholder)
 *            key duy nhất trong Topic, không chứa "-". Mục tự tạo có key "x…".
 *            hideIf { id, value } : ẩn mục khi kết quả của mục id bằng value
 *            gate   'なし'        : mục cổng — chọn giá trị này thì ẩn mọi mục khác trong Topic
 * Todo     { id, text, done }
 *
 * Tiến độ (State) lưu riêng, dạng phẳng:  "<topicId>-<itemKey>"            → kết quả/対象外('na')
 *                                          "<topicId>-<itemKey>:<lần 1..3>" → 〇/△ hoặc ○/修正
 *                                          "<topicId>-<itemKey>:memo"       → ghi chú
 */
const DEFAULT_CONTENT={
 "version": 3,
 "tabs": [
  {
   "id": "drawing",
   "mode": "status",
   "title": "Kiểm tra bản vẽ",
   "heading": "Giai đoạn 1 · Kiểm tra bản vẽ",
   "ja": "図面照査",
   "sub": "Làm TRƯỚC khi lập dữ liệu. Kết quả kiểm tra: 〇 OK · 差異有 có sai khác · 要相談 cần hỏi · - không có",
   "topics": [
    {
     "id": "0-0",
     "builtin": true,
     "who": "me",
     "vi": "Chuẩn bị",
     "ja": "【事前準備】",
     "items": [
      {
       "key": "0",
       "vi": "Xác định bộ bản vẽ cần kiểm tra",
       "ja": "照査する図面を確認する",
       "todos": [],
       "memoHint": "Bản vẽ đã nhận: loại · số tờ · tên file. VD: 平面 2 tờ, 縦断 1, 横断 12"
      },
      {
       "key": "1",
       "vi": "Đổi file bản vẽ sang .sfc",
       "ja": "図面ファイル形式をsfcに変換(A納図の連続図面変換)",
       "tip": "Dùng chức năng 連続図面変換 của A納図",
       "todos": [],
       "memoHint": "Số file đã đổi sang .sfc · file lỗi (nếu có)"
      },
      {
       "key": "2",
       "vi": "Nhập bình đồ, trắc dọc, trắc ngang + bản vẽ cần thiết vào SiTECH 3D",
       "ja": "SiTECH3Dに平面、縦断、横断、必要な図面を取り込む",
       "todos": [],
       "memoHint": "Bản vẽ đã nhập · bản vẽ còn thiếu"
      },
      {
       "key": "3",
       "vi": "Đặt tên file: YYMMDD_số thứ tự_tên công trình",
       "ja": "SiTECH3Dのファイル名が西暦下2桁+日付4桁_00_工事名とする",
       "tip": "VD 250304_01_工事名.tsx · số 01 đếm lại mỗi ngày · tên ngắn, không có dấu cách",
       "todos": [],
       "memoHint": "Tên file đã đặt. VD: 250304_01_工事名.tsx"
      },
      {
       "key": "4",
       "vi": "Có file sim/csv mốc khống chế thì nhập vào",
       "ja": "基準点のsimまたはcsvデータがあれば取り込む",
       "todos": [],
       "memoHint": "Tên file sim/csv · số mốc đã nhập"
      },
      {
       "key": "5",
       "vi": "Căn tỷ lệ từng bản vẽ trên SiTECH 3D",
       "ja": "SiTECH3Dで各図面縮尺合わせ",
       "tip": "Không căn trên A納図 vì sẽ lệch nhẹ",
       "todos": [],
       "memoHint": "Bản vẽ nào căn theo kích thước nào. VD: 横断 theo khoảng cách cọc 20 m"
      },
      {
       "key": "6",
       "vi": "Ghi lại đã căn tỷ lệ bình đồ theo cái gì",
       "ja": "平面図の縮尺合わせは、何を使用して設定したか",
       "tip": "VD: tọa độ sim, dấu tombo (とんぼ), bản vẽ tuyến, bảng tính tuyến…",
       "todos": [],
       "memoHint": "Đã căn theo: tọa độ sim / とんぼ / bản vẽ tuyến / bảng tính tuyến"
      }
     ]
    },
    {
     "id": "0-1",
     "builtin": true,
     "who": "me",
     "vi": "Bình đồ",
     "ja": "【平面図】",
     "items": [
      {
       "key": "0",
       "vi": "Đối chiếu tọa độ các yếu tố tuyến và điểm IP đo trên bình đồ với dữ liệu được cấp. Sai số trong phạm vi ±5 mm",
       "ja": "提供データの平面線形座標と平面図から計測した平面線形座標との差が±5mm以内か",
       "tip": "Ghi lại tài liệu dùng để đối chiếu, VD bảng tọa độ trên bản vẽ",
       "todos": [],
       "memoHint": "Tài liệu đối chiếu · sai số lớn nhất (mm). VD: bảng tọa độ tờ 2, lớn nhất 3 mm tại IP2"
      },
      {
       "key": "1",
       "vi": "Dùng 座標確認 trong SiTECH 3D để đối chiếu vị trí mốc trong 座標管理 với bình đồ. Sai số trong phạm vi ±5 mm",
       "ja": "SiTECH 3Dの座標確認で、座標管理に登録されている基準点と平面図上の基準点位置との差が±5mm以内か",
       "tip": "Bản vẽ không vẽ mốc thì bỏ qua",
       "todos": [],
       "memoHint": "Mốc đã đối chiếu · sai số (mm). VD: KBM1 2 mm, KBM2 1 mm"
      },
      {
       "key": "2",
       "vi": "Kiểm tra tuyến dự kiến tạo và hình dạng phạm vi tạo có vuông góc với nhau không",
       "ja": "作成予定線形と作成範囲形状が直交しているか",
       "tip": "Tuyến và phạm vi lập phải hỏi lại Main",
       "todos": [],
       "memoHint": "Tuyến & phạm vi đã xác nhận với Main (ai, ngày)"
      }
     ]
    },
    {
     "id": "0-2",
     "builtin": true,
     "who": "me",
     "vi": "Trắc dọc",
     "ja": "【縦断図】",
     "items": [
      {
       "key": "0",
       "vi": "Đo lý trình cộng dồn / khoảng cách lẻ → kiểm tra tỷ lệ ngang",
       "ja": "追加距離または単距離を計測して横縮尺を確認",
       "todos": [],
       "memoHint": "Khoảng đã đo → tỷ lệ ngang. VD: 20 m = 1/500"
      },
      {
       "key": "1",
       "vi": "Đo vạch chia trục đứng → kiểm tra tỷ lệ đứng",
       "ja": "縦軸メモリを計測して縦縮尺を確認",
       "todos": [],
       "memoHint": "Vạch đã đo → tỷ lệ đứng. VD: 1 m = 1/100"
      }
     ]
    },
    {
     "id": "0-3",
     "builtin": true,
     "who": "me",
     "vi": "Trắc ngang",
     "ja": "【横断図】",
     "items": [
      {
       "key": "0",
       "vi": "Cao độ thiết kế trên trắc ngang = trên trắc dọc",
       "ja": "横断図「計画高」と縦断図「計画高」が一致しているか",
       "todos": [],
       "memoHint": "Cọc lệch · cao độ trắc ngang / trắc dọc. VD: No.5 12.350 / 12.345"
      },
      {
       "key": "1",
       "vi": "Cao độ FH ghi trên trắc ngang = cao độ đo được trên bản vẽ",
       "ja": "表記されている横断図「計画高（FH）」と横断図上で計測した結果が一致するか",
       "todos": [],
       "memoHint": "Cọc lệch · FH ghi / FH đo"
      },
      {
       "key": "2",
       "vi": "Chạy 寸法照査 (kiểm tra kích thước) trên SiTECH 3D",
       "ja": "SiTECH３Dの寸法照査を実施",
       "todos": [],
       "memoHint": "Số chỗ 寸法照査 báo lệch · cọc nào"
      },
      {
       "key": "dim",
       "vi": "① Tự đo và kiểm tra kích thước chưa được 寸法照査 đánh dấu",
       "ja": "寸法照査でチェックされなかった①寸法値の確認",
       "hideIf": {
        "id": "0-3-2",
        "value": "-"
       },
       "todos": [],
       "memoHint": "Kích thước đã tự đo: cọc · vị trí · giá trị ghi / đo"
      },
      {
       "key": "manual",
       "vi": "② Tự đo và kiểm tra độ dốc mặt đường, mái taluy và các độ dốc khác chưa được 寸法照査 đánh dấu",
       "ja": "寸法照査でチェックされなかった②各勾配(道路や法面など)の確認",
       "hideIf": {
        "id": "0-3-2",
        "value": "-"
       },
       "todos": [],
       "memoHint": "Độ dốc đã tự đo: cọc · vị trí · giá trị ghi / đo"
      },
      {
       "key": "3",
       "vi": "Sơ đồ vuốt siêu cao (trắc dọc) = độ dốc mặt đường (trắc ngang)",
       "ja": "縦断図「片勾配擦り付け図」と横断図「道路勾配」が一致するか確認",
       "todos": [],
       "memoHint": "Cọc có độ dốc mặt đường không khớp sơ đồ siêu cao"
      },
      {
       "key": "4",
       "vi": "Có ghi chú cao độ thì đo lại để kiểm",
       "ja": "標高旗揚げがある場合は計測して確認",
       "todos": [],
       "memoHint": "Ghi chú cao độ đã đo: cọc · giá trị ghi / đo"
      },
      {
       "key": "5",
       "vi": "Chọn đúng chế độ Đường / Sông",
       "ja": "道路モードか河川モードが間違っていないか",
       "tip": "Đường: nhìn từ điểm đầu → điểm cuối · Sông: nhìn từ thượng lưu → hạ lưu",
       "choices": [
        "道路",
        "河川"
       ],
       "todos": [],
       "memoHint": "Căn cứ chọn chế độ. VD: hướng lý trình trên bình đồ"
      }
     ]
    },
    {
     "id": "0-4",
     "builtin": true,
     "who": "me",
     "vi": "Bản vẽ khai triển (nếu có)",
     "ja": "【展開図】",
     "items": [
      {
       "key": "has",
       "vi": "Có bản vẽ khai triển không?",
       "ja": "展開図の有無",
       "choices": [
        "あり",
        "なし"
       ],
       "gate": "なし",
       "todos": []
      },
      {
       "key": "0",
       "vi": "Chạy 寸法照査 — đặt thuộc tính bản vẽ là 横断",
       "ja": "SiTECH３Dの寸法照査を実施※図面属性を横断にする",
       "todos": [],
       "memoHint": "Số chỗ 寸法照査 báo lệch · vị trí"
      },
      {
       "key": "dim",
       "vi": "① Tự đo và kiểm tra kích thước chưa được 寸法照査 đánh dấu",
       "ja": "寸法照査でチェックされなかった①寸法値の確認",
       "hideIf": {
        "id": "0-4-0",
        "value": "-"
       },
       "todos": [],
       "memoHint": "Kích thước đã tự đo: vị trí · giá trị ghi / đo"
      },
      {
       "key": "manual",
       "vi": "② Tự đo và kiểm tra cao độ ghi trên bản vẽ chưa được 寸法照査 đánh dấu",
       "ja": "寸法照査でチェックされなかった②旗揚げ高さの確認",
       "hideIf": {
        "id": "0-4-0",
        "value": "-"
       },
       "todos": [],
       "memoHint": "Cao độ đã tự đo: vị trí · giá trị ghi / đo"
      },
      {
       "key": "1",
       "vi": "Cao độ ghi chú / chiều cao đứng trên khai triển = số liệu trắc ngang",
       "ja": "展開図の旗揚げ高さ・垂直高と横断図の数値が一致しているか",
       "tip": "Áp dụng cho tường chắn, tường xếp khối…",
       "todos": [],
       "memoHint": "Công trình đã đối chiếu (tường chắn…) · chỗ lệch"
      }
     ]
    }
   ]
  },
  {
   "id": "data",
   "mode": "rounds",
   "title": "Lập dữ liệu & kiểm tra",
   "heading": "Giai đoạn 2 · Lập dữ liệu & kiểm tra",
   "ja": "データ作成",
   "sub": "Làm lần lượt Bước 1 → 10. Mỗi mục có tối đa 3 lần kiểm. Khi cần sửa, kiểm lại ở lần tiếp theo. Kết quả lần cuối quyết định tiến độ. Bấm lại để bỏ chọn. 対象外 loại mục khỏi cả hai bước.",
   "topics": [
    {
     "id": "1-0",
     "builtin": true,
     "who": "me",
     "vi": "Lập bình đồ",
     "short": "Lập bình đồ",
     "ja": "手順1 平面作業【作成者】",
     "flow": "Lập → Tự kiểm (cột 1·2·3) → Gửi yêu cầu kiểm tra",
     "items": [
      {
       "key": "0",
       "vi": "Tọa độ mốc khớp tài liệu tham chiếu",
       "ja": "参照資料の基準点座標と一致しているか※手入力の場合は特に",
       "tip": "Nhập tay thì càng phải kiểm kỹ",
       "group": "基準点 Mốc khống chế",
       "todos": [],
       "memoHint": "Mốc đã đối chiếu · tài liệu tham chiếu"
      },
      {
       "key": "1",
       "vi": "Tên công trường / tên tuyến ≤ 15 ký tự (nên ≤ 10)",
       "ja": "現場名・路線名を15文字以内で作成(推奨10文字)しているか",
       "group": "線形 Tuyến",
       "todos": [],
       "memoHint": "Tên đã đặt. VD: 〇〇線 (8 ký tự)"
      },
      {
       "key": "2",
       "vi": "Lập tuyến từ yếu tố ngay trước đến ngay sau phạm vi thi công",
       "ja": "施工範囲のひとつ前・ひとつ後の要素で作成する",
       "tip": "Không có bản vẽ thì không bắt buộc",
       "todos": []
      },
      {
       "key": "3",
       "vi": "Bán kính R, thông số A nhập vào khớp bảng tính tuyến / trắc dọc",
       "ja": "線形の入力数値(半径・パラメータ)は、線形計算書や縦断図と一致しているか",
       "todos": [],
       "memoHint": "R, A đã nhập · nguồn số liệu"
      },
      {
       "key": "4",
       "vi": "Đối chiếu tọa độ chính của các yếu tố tuyến và cọc trong kết quả tính với bảng tính hoặc bản vẽ tuyến. Sai số trong phạm vi ±1 mm",
       "ja": "「計算結果の要素・測点座標」と「線形計算書や線形図」の主要座標が一致しているか(±1mm以内)",
       "todos": [],
       "memoHint": "Sai số lớn nhất (mm) · tại yếu tố / cọc nào"
      },
      {
       "key": "5",
       "vi": "Dùng 線形確認: tuyến trùng với bình đồ",
       "ja": "SiTECH３D線形確認で平面図と線形が一致しているか",
       "todos": []
      },
      {
       "key": "6",
       "vi": "Tên cọc khớp bản vẽ thiết kế & bảng tính tuyến",
       "ja": "作成した測点名が「設計図」や「線形計算書」と一致しているか",
       "group": "測点名 Tên cọc",
       "todos": []
      },
      {
       "key": "7",
       "vi": "Định dạng tên cọc thống nhất (2NO, KNO…)",
       "ja": "測点名形式が一致するか(2NOやKNO)",
       "tip": "Có trường hợp không làm được",
       "todos": []
      },
      {
       "key": "8",
       "vi": "Tên cọc tại từng điểm chủ yếu (yếu tố) khớp",
       "ja": "各要素の測点名が一致するか",
       "todos": []
      },
      {
       "key": "9",
       "vi": "Đường cong tròn đơn: tên cọc chủ yếu (SP hay MC) đúng",
       "ja": "単円の役杭名(SPかMC)が一致しているか",
       "todos": []
      },
      {
       "key": "10",
       "vi": "Đã đặt Break (đứt lý trình) ở chỗ cần, tên cọc khớp bản vẽ",
       "ja": "必要箇所にブレーキ設定をして、測点名が図面と一致しているか",
       "group": "ブレーキ Đứt lý trình",
       "todos": [],
       "memoHint": "Vị trí đã đặt Break · tên cọc trước / sau"
      },
      {
       "key": "11",
       "vi": "Không nhầm cọc bên phải / trái (±), kể cả tên cọc",
       "ja": "右左(±)測点の間違いがないか(測点名も含む)",
       "group": "堰堤 Đập (đập ổn định lòng / tường đứng)",
       "todos": []
      }
     ],
     "review": {
      "id": "1-1",
      "vi": "Kiểm tra bình đồ",
      "short": "Kiểm tra bình đồ",
      "ja": "手順2【メイン・補助】",
      "flow": "Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo."
     }
    },
    {
     "id": "1-2",
     "builtin": true,
     "who": "me",
     "vi": "Lập trắc dọc",
     "short": "Lập trắc dọc",
     "ja": "手順3 縦断作業【作成者】",
     "flow": "Lập → Tự kiểm → Gửi yêu cầu kiểm tra",
     "items": [
      {
       "key": "0",
       "vi": "Lập từ điểm đổi dốc trước đến sau phạm vi thi công",
       "ja": "施工範囲の前後縦断変化点で作成しているか",
       "tip": "Có đường cong đứng thì lấy trọn đoạn đó. Không có bản vẽ thì không bắt buộc",
       "todos": []
      },
      {
       "key": "1",
       "vi": "Số liệu điểm đổi dốc & đường cong đứng nhập đúng",
       "ja": "縦断変化点とバーチカルの入力内容は間違いないか",
       "todos": []
      },
      {
       "key": "2",
       "vi": "Điểm đổi dốc đã tính tới Break (đứt lý trình)",
       "ja": "ブレーキを加味した変化点になっているか",
       "todos": []
      },
      {
       "key": "3",
       "vi": "Dùng 計画高確認: cao độ thiết kế tính ra = số trên trắc dọc",
       "ja": "計画高確認にて計算結果と縦断図数値に相違が無いか確認",
       "tip": "Phần mềm không làm được thì so bằng mắt",
       "todos": [],
       "memoHint": "Cọc lệch · cao độ tính / cao độ trên trắc dọc"
      },
      {
       "key": "4",
       "vi": "Điểm đổi siêu cao & mở rộng khớp trắc dọc",
       "ja": "入力した片勾配や拡幅の変化点が縦断図と一致しているか",
       "tip": "Hay lệch nhẹ → kẻ đường dóng đứng tại điểm thay đổi để so",
       "todos": [],
       "memoHint": "Điểm đổi đã kẻ dóng để so · chỗ lệch"
      }
     ],
     "review": {
      "id": "1-3",
      "vi": "Kiểm tra trắc dọc",
      "short": "Kiểm tra trắc dọc",
      "ja": "手順4【メイン・補助】",
      "flow": "Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo."
     }
    },
    {
     "id": "1-4",
     "builtin": true,
     "who": "me",
     "vi": "Trắc ngang: lập 1 cọc",
     "short": "Lập 1 cọc",
     "ja": "手順5 横断(1測点)【作成者】",
     "flow": "Chọn cọc có nhiều hình dạng → lập đủ hình dạng → Tự kiểm → Gửi yêu cầu kiểm tra",
     "items": [
      {
       "key": "0",
       "vi": "Kích thước, độ dốc từng lớp thiết kế khớp trắc ngang",
       "ja": "各計画層の形状(サイズ・勾配)が横断図の数値と一致しているか",
       "tip": "Chỗ nào có ghi số là bắt buộc kiểm",
       "todos": [],
       "memoHint": "Cọc đã chọn để lập · lớp đã kiểm"
      },
      {
       "key": "1",
       "vi": "Khớp số liệu bản vẽ kết cấu",
       "ja": "構造図の数値と一致しているか",
       "tip": "Hình vẽ và kích thước ghi khác nhau → hỏi",
       "todos": []
      },
      {
       "key": "2",
       "vi": "Vị trí từng lớp (khoảng cách ngang, chênh cao) đúng",
       "ja": "各計画層の位置(離れ・比高)が間違っていないか",
       "todos": []
      },
      {
       "key": "3",
       "vi": "Không thừa, không thiếu lớp thiết kế",
       "ja": "作成した計画層に過不足がないか",
       "todos": []
      },
      {
       "key": "4",
       "vi": "Cao độ hình dạng = cao độ ghi chú trên trắc ngang",
       "ja": "作成形状が横断図の旗揚げ高さと一致しているか",
       "todos": []
      },
      {
       "key": "5",
       "vi": "Cao độ hình dạng = ghi chú trên khai triển / trắc dọc đáy cống",
       "ja": "作成形状が展開図・管底縦断図の旗揚げ高さと一致しているか",
       "todos": []
      },
      {
       "key": "6",
       "vi": "MC/MG: mặt thẳng đứng đã cho nghiêng 10mm ở「水平長」",
       "ja": "垂直面は「水平長」に10mmの転びを付けているか",
       "todos": []
      }
     ],
     "review": {
      "id": "1-5",
      "vi": "Kiểm tra 1 cọc",
      "short": "Kiểm tra 1 cọc",
      "ja": "手順6【メイン・補助】",
      "flow": "Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo."
     }
    },
    {
     "id": "1-6",
     "builtin": true,
     "who": "me",
     "vi": "Trắc ngang: lập mặt cắt tiêu chuẩn",
     "short": "Lập mặt cắt tiêu chuẩn",
     "ja": "手順7 横断(規定)【作成者】",
     "flow": "Lập mặt cắt tiêu chuẩn → Tự kiểm → Gửi yêu cầu kiểm tra",
     "items": [
      {
       "key": "0",
       "vi": "Lớp bổ sung / lớp thay đổi: kích thước, độ dốc khớp trắc ngang",
       "ja": "追加・変化する計画層の形状(サイズ・勾配)が横断図の数値と一致しているか ※数字がある箇所は必須",
       "tip": "Bắt buộc kiểm tra tại những vị trí có ghi số. Lớp bổ sung = lớp thêm sau bước 1 cọc. Lớp thay đổi = hình dạng đổi theo từng cọc (lớp mặt có siêu cao/mở rộng, tường chắn, rãnh dốc tự do…)",
       "todos": []
      },
      {
       "key": "1",
       "vi": "Khớp bản vẽ kết cấu",
       "ja": "構造図の数値と一致しているか",
       "tip": "Hình vẽ và kích thước ghi khác nhau → hỏi",
       "todos": []
      },
      {
       "key": "2",
       "vi": "Khoảng cách ngang, chênh cao của lớp bổ sung / thay đổi đúng",
       "ja": "追加・変化する計画層の形状(離れ・比高)が間違っていないか",
       "todos": []
      },
      {
       "key": "3",
       "vi": "Không thừa, không thiếu lớp",
       "ja": "作成した計画層に過不足がないか",
       "todos": []
      },
      {
       "key": "4",
       "vi": "Cao độ = ghi chú trên trắc ngang",
       "ja": "作成形状が横断図の旗揚げ高さと一致しているか",
       "todos": []
      },
      {
       "key": "5",
       "vi": "Cao độ = ghi chú trên khai triển / trắc dọc đáy cống",
       "ja": "作成形状が展開図・管底縦断図の旗揚げ高さと一致しているか",
       "todos": []
      },
      {
       "key": "6",
       "vi": "MC/MG: mặt đứng nghiêng 10mm ở「水平長」",
       "ja": "垂直面は「水平長」に10mmの転びを付けているか",
       "todos": []
      }
     ],
     "review": {
      "id": "1-7",
      "vi": "Kiểm tra mặt cắt tiêu chuẩn",
      "short": "Kiểm tra mặt cắt tiêu chuẩn",
      "ja": "手順8【メイン・補助】",
      "flow": "Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo."
     }
    },
    {
     "id": "1-8",
     "builtin": true,
     "who": "me",
     "vi": "Trắc ngang: lập toàn bộ cọc bổ sung (hoàn thiện)",
     "short": "Lập cọc bổ sung",
     "ja": "手順9 横断(最終)・任意点【作成者】",
     "flow": "Lập hết cọc bổ sung → Tự kiểm → Gửi yêu cầu kiểm tra",
     "items": [
      {
       "key": "0",
       "vi": "Hình dạng tại cọc bổ sung khớp nhau (kích thước, độ dốc)",
       "ja": "任意点の各形状(サイズ・勾配)の整合性がとれているか",
       "group": "計画層 Lớp thiết kế",
       "todos": []
      },
      {
       "key": "1",
       "vi": "Loại mặt cắt (横断種別) đặt đúng",
       "ja": "横断種別の設定に誤りが無いか",
       "todos": []
      },
      {
       "key": "2",
       "vi": "Vị trí (khoảng cách ngang, chênh cao) đúng",
       "ja": "各形状の位置(離れ・比高)が間違っていないか",
       "todos": []
      },
      {
       "key": "3",
       "vi": "Điểm đặc trưng đã nối với nhau (xem ở TS出来形設定)",
       "ja": "各形状の構成点は接続されているか(TS出来形設定にて確認)",
       "tip": "Mặt cắt W: hình dạng giống nhau thì phải nối",
       "group": "構成点 Điểm đặc trưng mặt cắt",
       "todos": []
      },
      {
       "key": "4",
       "vi": "Vuông góc với mái taluy và các hình dạng khác",
       "ja": "法面や他形状と直交しているか",
       "todos": []
      },
      {
       "key": "5",
       "vi": "Đã tạo cọc tại chỗ đổi hình dạng trên bình đồ",
       "ja": "平面図にある形状変化点の測点を作成しているか",
       "tip": "VD: bề rộng lớp mặt đổi tại hố ga thu nước → phải thêm cọc",
       "todos": [],
       "memoHint": "Cọc đã thêm tại chỗ đổi hình dạng · lý do"
      },
      {
       "key": "6",
       "vi": "Cọc thay đổi khớp ghi chú trên bình đồ",
       "ja": "平面図旗揚げと変化測点が一致しているか",
       "todos": []
      },
      {
       "key": "7",
       "vi": "Xem 3D: hình dạng không bất thường",
       "ja": "３Dビューで確認して形状がおかしくないか",
       "tip": "VD mái taluy bị trượt lùi đột ngột — thực tế không thi công vậy → chụp, báo và hỏi khách hàng",
       "group": "3D・勾配",
       "todos": [],
       "memoHint": "Chỗ bất thường đã chụp · đã hỏi ai"
      },
      {
       "key": "8",
       "vi": "Độ dốc hình dạng = kết quả tính trắc dọc",
       "ja": "縦断の計算結果と作成形状の勾配が一致しているか",
       "todos": []
      },
      {
       "key": "9",
       "vi": "Đã tạo cọc tại điểm đổi siêu cao / mở rộng",
       "ja": "勾配拡幅変化点の測点を作成したか",
       "todos": []
      },
      {
       "key": "10",
       "vi": "Cọc đổi hình dạng khớp bản vẽ khai triển",
       "ja": "形状が変化する測点が展開図と一致しているか",
       "group": "展開図 Khai triển",
       "todos": []
      },
      {
       "key": "11",
       "vi": "Cao độ hình dạng = cao độ ghi chú khai triển",
       "ja": "「作成形状高さ」と「展開図旗揚げ高さ」が一致しているか",
       "tip": "Không có ghi chú vẫn phải kiểm điểm thay đổi",
       "todos": []
      },
      {
       "key": "12",
       "vi": "Đã kiểm cao độ trong đoạn đường cong đứng",
       "ja": "バーチカル区間の形状で高さを確認しているか",
       "tip": "Công trình trên cùng tuyến có thể bị kéo theo đường cong đứng → thêm cọc, sửa cao độ móng…",
       "group": "バーチカル・折れ点",
       "todos": []
      },
      {
       "key": "13",
       "vi": "Đã tạo cọc trước và sau điểm gãy",
       "ja": "折れ点の前後に測点を作成したか",
       "todos": []
      },
      {
       "key": "14",
       "vi": "Hình dạng tại điểm gãy không bị xoắn",
       "ja": "折れ点部の形状がねじれていないか",
       "todos": []
      },
      {
       "key": "15",
       "vi": "Tạo cọc cách 10mm, KHÔNG dùng mặt cắt W",
       "ja": "W断面ではなく10mm離れで測点を作成しているか",
       "group": "MC/MG",
       "todos": []
      },
      {
       "key": "16",
       "vi": "Mặt đứng nghiêng 10mm ở「水平長」",
       "ja": "垂直面は「水平長」に10mmの転びを付けているか",
       "todos": []
      }
     ],
     "review": {
      "id": "1-9",
      "vi": "Kiểm tra hoàn thiện",
      "short": "Kiểm tra hoàn thiện",
      "ja": "手順10【メイン・補助】",
      "flow": "Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo."
     }
    }
   ]
  }
 ]
};
