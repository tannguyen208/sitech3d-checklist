/* Nội dung MẶC ĐỊNH của checklist (sinh từ 2 file Excel gốc).
 * Đây chỉ là dữ liệu khởi tạo: khi người dùng thêm/sửa/xóa, bản đã chỉnh được lưu
 * trong localStorage (xem checklist-store.js). Sửa file này không ghi đè bản đã chỉnh.
 *
 * Cấu trúc dữ liệu
 * ─────────────────────────────────────────────────────────────────────────────
 * Content  { version, tabs: Tab[], textBase? }
 *            textBase: bản chữ mặc định lúc lưu gần nhất. Sửa chữ ở file này thì các trường
 *            người dùng chưa tự sửa sẽ tự cập nhật theo (xem checklist-store.js).
 *
 * Quy ước câu chữ tiếng Việt
 *   - Mục kiểm tra: "<đối tượng> khớp với <tài liệu> (sai số ≤ ±n mm)". Việc cần làm bắt đầu bằng động từ.
 *   - Thuật ngữ: bình đồ · trắc dọc · trắc ngang · bản vẽ chi tiết cấu kiện · bản vẽ kết cấu · cọc · cọc bổ sung ·
 *     điểm chủ yếu · điểm đổi dốc · đường cong đứng · siêu cao · mở rộng · đứt lý trình (Break) · điểm gãy ·
 *     lớp thiết kế · cao độ thiết kế · cao độ hoàn thiện (FH) · cao độ ghi trên bản vẽ (旗揚げ).
 *   - Nhóm (group): "日本語 · Tiếng Việt". Gợi ý ghi chú: "A · B · giá trị ghi / đo (đơn vị)".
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
 * Lưu trữ: mỗi công trình có Content + State riêng, tất cả nằm trong một bản ghi IndexedDB
 *          (xem đầu checklist-store.js).
 * Tiến độ (State) lưu riêng, dạng phẳng:  "<topicId>-<itemKey>"            → kết quả/対象外('na')
 *                                          "<topicId>-<itemKey>:<lần 1..3>" → 〇/△ hoặc ○/修正
 *                                          "0-0-6:scaleMethod" → cách căn tỷ lệ bình đồ (D13)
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
   "sub": "Làm TRƯỚC khi lập dữ liệu. Chọn kết quả cho từng mục: 〇 Đạt · 差異有 Có sai khác · 要相談 Cần trao đổi · - Không có",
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
       "vi": "Xác định các bản vẽ cần kiểm tra",
       "ja": "照査する図面を確認する",
       "todos": [],
       "memoHint": "Loại bản vẽ · tên file · số tờ đã nhận · tờ còn thiếu"
      },
      {
       "key": "1",
       "vi": "Chuyển file bản vẽ sang định dạng .sfc",
       "ja": "図面ファイル形式をsfcに変換(A納図の連続図面変換)",
       "tip": "Dùng chức năng 連続図面変換 (chuyển đổi hàng loạt) của A納図",
       "todos": [],
       "memoHint": "File đã chuyển sang .sfc · file lỗi và lý do (nếu có)"
      },
      {
       "key": "2",
       "vi": "Nhập bình đồ, trắc dọc, trắc ngang và các bản vẽ cần thiết khác vào SiTECH 3D",
       "ja": "SiTECH3Dに平面、縦断、横断、必要な図面を取り込む",
       "todos": [],
       "memoHint": "Các tờ đã nhập · tờ còn thiếu (nếu có)"
      },
      {
       "key": "3",
       "vi": "Đặt tên file SiTECH 3D theo dạng YYMMDD_số thứ tự_tên công trình",
       "ja": "SiTECH3Dのファイル名が西暦下2桁+日付4桁_00_工事名とする",
       "tip": "VD: 250304_01_工事名.tsx · số thứ tự bắt đầu lại từ 01 mỗi ngày · tên công trình ngắn, không có dấu cách",
       "todos": [],
       "memoHint": "Tên file đã lưu. VD: 250304_01_工事名.tsx"
      },
      {
       "key": "4",
       "vi": "Nhập file tọa độ mốc khống chế (.sim hoặc .csv) nếu có",
       "ja": "基準点のsimまたはcsvデータがあれば取り込む",
       "todos": [],
       "memoHint": "Tên file SIM/CSV · số mốc đã nhập · mốc bị bỏ qua (nếu có)"
      },
      {
       "key": "5",
       "vi": "Căn tỷ lệ từng bản vẽ trong SiTECH 3D",
       "ja": "SiTECH3Dで各図面縮尺合わせ",
       "tip": "Không căn tỷ lệ trên A納図 vì kết quả sẽ bị lệch nhẹ",
       "todos": [],
       "memoHint": "Tờ bản vẽ · kích thước dùng để căn · giá trị đo lại sau khi căn"
      },
      {
       "key": "6",
       "vi": "Ghi lại cách đã căn tỷ lệ bình đồ",
       "ja": "平面図の縮尺合わせは、何を使用して設定したか",
       "tip": "Chọn căn cứ đã dùng: tọa độ SIM, dấu tombo (とんぼ), bản vẽ tuyến hoặc bảng tính tuyến",
       "todos": [],
       "excelInput": {"field": "scaleMethod", "cell": "D13", "label": "Cách căn tỷ lệ bình đồ (縮尺合わせの方法)", "options": ["Tọa độ SIM (SIM座標)", "Dấu tombo (とんぼ)", "Bản vẽ tuyến (線形図)", "Bảng tính tuyến (線形計算書)"]},
       "memoHint": "Tờ bình đồ · sai lệch sau khi căn hoặc điểm cần lưu ý (nếu có)"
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
       "vi": "Tọa độ tuyến đo trên bình đồ khớp với dữ liệu được cấp (sai số ≤ ±5 mm)",
       "ja": "提供データの平面線形座標と平面図から計測した平面線形座標との差が±5mm以内か",
       "tip": "Đo tọa độ các điểm chủ yếu và đỉnh IP trên bình đồ rồi so với dữ liệu được cấp. Chọn tài liệu đã dùng để đối chiếu ở ô bên dưới",
       "todos": [],
       "excelInput": {"field": "source", "cell": "F20", "label": "Tài liệu đối chiếu tọa độ (確認に使用した資料・データ)", "options": ["Bảng tọa độ trên bản vẽ (図面にある座標リスト)", "Bảng tính tuyến (線形計算書)", "Bản vẽ tuyến (線形図)", "Dữ liệu tọa độ SIM (SIM座標データ)", "Tệp tọa độ CSV (座標CSVファイル)"]},
       "memoHint": "Yếu tố tuyến hoặc đỉnh IP có sai số lớn nhất · sai số (mm)"
      },
      {
       "key": "1",
       "vi": "Vị trí mốc trong 座標管理 khớp với bình đồ (sai số ≤ ±5 mm)",
       "ja": "SiTECH 3Dの座標確認で、座標管理に登録されている基準点と平面図上の基準点位置との差が±5mm以内か",
       "tip": "Kiểm bằng chức năng 座標確認 của SiTECH 3D. Bình đồ không thể hiện mốc thì chọn -",
       "todos": [],
       "memoHint": "Tên mốc · độ lệch giữa 座標管理 và bình đồ (mm)"
      },
      {
       "key": "2",
       "vi": "Tuyến dự kiến lập vuông góc với ranh giới phạm vi lập dữ liệu",
       "ja": "作成予定線形と作成範囲形状が直交しているか",
       "tip": "Tuyến và phạm vi lập dữ liệu phải xác nhận lại với người kiểm tra chính (Main)",
       "todos": [],
       "memoHint": "Đã xác nhận với Main (ai, ngày) · đoạn không vuông góc (nếu có)"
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
       "vi": "Kiểm tra tỷ lệ ngang: đo lý trình cộng dồn hoặc khoảng cách giữa hai cọc, so với số ghi trên bản vẽ",
       "ja": "追加距離または単距離を計測して横縮尺を確認",
       "todos": [],
       "memoHint": "Hai cọc dùng để đo · khoảng cách ghi / đo (m) · tỷ lệ ngang"
      },
      {
       "key": "1",
       "vi": "Kiểm tra tỷ lệ đứng: đo khoảng chia trên trục cao độ, so với số ghi trên bản vẽ",
       "ja": "縦軸メモリを計測して縦縮尺を確認",
       "todos": [],
       "memoHint": "Hai vạch cao độ · chênh cao ghi / đo (m) · tỷ lệ đứng"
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
       "vi": "Cao độ thiết kế trên trắc ngang khớp với trắc dọc",
       "ja": "横断図「計画高」と縦断図「計画高」が一致しているか",
       "todos": [],
       "memoHint": "Cọc · cao độ thiết kế trên trắc ngang / trắc dọc (m)"
      },
      {
       "key": "1",
       "vi": "Cao độ hoàn thiện (FH) ghi trên trắc ngang khớp với giá trị đo trên bản vẽ",
       "ja": "表記されている横断図「計画高（FH）」と横断図上で計測した結果が一致するか",
       "todos": [],
       "memoHint": "Cọc · FH ghi / FH đo (m)"
      },
      {
       "key": "2",
       "vi": "Chạy chức năng 寸法照査 (kiểm tra kích thước tự động) của SiTECH 3D",
       "ja": "SiTECH３Dの寸法照査を実施",
       "todos": [],
       "memoHint": "Phạm vi cọc đã chạy · số vị trí báo lệch · cọc cần xem lại (nếu có)"
      },
      {
       "key": "dim",
       "vi": "① Tự đo các kích thước mà 寸法照査 không kiểm được",
       "ja": "寸法照査でチェックされなかった①寸法値の確認",
       "hideIf": {
        "id": "0-3-2",
        "value": "-"
       },
       "todos": [],
       "memoHint": "Cọc · bộ phận · kích thước ghi / đo (kèm đơn vị)"
      },
      {
       "key": "manual",
       "vi": "② Tự đo các độ dốc (mặt đường, mái taluy…) mà 寸法照査 không kiểm được",
       "ja": "寸法照査でチェックされなかった②各勾配(道路や法面など)の確認",
       "hideIf": {
        "id": "0-3-2",
        "value": "-"
       },
       "todos": [],
       "memoHint": "Cọc · trái/phải · mặt đường hoặc mái taluy · độ dốc ghi / đo"
      },
      {
       "key": "3",
       "vi": "Độ dốc mặt đường trên trắc ngang khớp với sơ đồ vuốt siêu cao trên trắc dọc",
       "ja": "縦断図「片勾配擦り付け図」と横断図「道路勾配」が一致するか確認",
       "todos": [],
       "memoHint": "Cọc · trái/phải · độ dốc theo sơ đồ siêu cao / trên trắc ngang (%)"
      },
      {
       "key": "4",
       "vi": "Đo lại các cao độ ghi trên trắc ngang (nếu có)",
       "ja": "標高旗揚げがある場合は計測して確認",
       "todos": [],
       "memoHint": "Cọc · vị trí ghi · cao độ ghi / đo (m)"
      },
      {
       "key": "5",
       "vi": "Chọn đúng chế độ Đường (道路) hoặc Sông (河川)",
       "ja": "道路モードか河川モードが間違っていないか",
       "tip": "Đường: nhìn theo chiều từ điểm đầu đến điểm cuối tuyến · Sông: nhìn từ thượng lưu xuống hạ lưu",
       "choices": [
        "道路",
        "河川"
       ],
       "todos": [],
       "memoHint": "Chiều tăng lý trình trên bình đồ · căn cứ chọn chế độ"
      }
     ]
    },
    {
     "id": "0-4",
     "builtin": true,
     "who": "me",
     "vi": "Bản vẽ chi tiết cấu kiện (nếu có)",
     "ja": "【展開図】",
     "items": [
      {
       "key": "has",
       "vi": "Có bản vẽ chi tiết cấu kiện không?",
       "ja": "展開図の有無",
       "choices": [
        "あり",
        "なし"
       ],
       "gate": "なし",
       "todos": [],
       "memoHint": "Tên file hoặc số tờ · hạng mục thể hiện (nếu có)"
      },
      {
       "key": "0",
       "vi": "Chạy 寸法照査 với thuộc tính bản vẽ đặt là 横断 (trắc ngang)",
       "ja": "SiTECH３Dの寸法照査を実施※図面属性を横断にする",
       "todos": [],
       "memoHint": "Tờ đã đặt thuộc tính 横断 · số vị trí báo lệch · vị trí cần xem lại (nếu có)"
      },
      {
       "key": "dim",
       "vi": "① Tự đo các kích thước mà 寸法照査 không kiểm được",
       "ja": "寸法照査でチェックされなかった①寸法値の確認",
       "hideIf": {
        "id": "0-4-0",
        "value": "-"
       },
       "todos": [],
       "memoHint": "Tờ · vị trí · kích thước ghi / đo (kèm đơn vị)"
      },
      {
       "key": "manual",
       "vi": "② Tự đo các cao độ ghi trên bản vẽ mà 寸法照査 không kiểm được",
       "ja": "寸法照査でチェックされなかった②旗揚げ高さの確認",
       "hideIf": {
        "id": "0-4-0",
        "value": "-"
       },
       "todos": [],
       "memoHint": "Tờ · vị trí · cao độ ghi / đo (m)"
      },
      {
       "key": "1",
       "vi": "Cao độ ghi và chiều cao đứng trên bản vẽ chi tiết cấu kiện khớp với trắc ngang",
       "ja": "展開図の旗揚げ高さ・垂直高と横断図の数値が一致しているか",
       "tip": "Áp dụng cho tường chắn, tường xếp khối…",
       "todos": [],
       "memoHint": "Hạng mục · cọc · giá trị trên bản vẽ chi tiết cấu kiện / trắc ngang (m)"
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
   "sub": "Làm lần lượt từ Bước 1 đến Bước 10. Mỗi mục kiểm tối đa 3 lần: cần sửa thì sửa rồi kiểm lại ở lần sau. Kết quả lần cuối được tính vào tiến độ. Bấm lại nút đã chọn để bỏ chọn. 対象外 = mục không áp dụng, bỏ qua ở cả người lập và người KT.",
   "topics": [
    {
     "id": "1-0",
     "builtin": true,
     "who": "me",
     "vi": "Lập bình đồ",
     "short": "Lập bình đồ",
     "ja": "手順1 平面作業【作成者】",
     "flow": "Lập dữ liệu → Tự kiểm tra (lần 1·2·3) → Gửi yêu cầu kiểm tra",
     "items": [
      {
       "key": "0",
       "vi": "Đối chiếu tọa độ từng mốc khống chế với tài liệu tham chiếu",
       "ja": "参照資料の基準点座標と一致しているか※手入力の場合は特に",
       "tip": "Kiểm tra kỹ các tọa độ nhập tay.",
       "group": "基準点 · Mốc khống chế",
       "todos": [],
       "memoHint": "Tên mốc · nguồn tọa độ · chênh lệch X, Y (mm)"
      },
      {
       "key": "1",
       "vi": "Đặt tên công trường và tên tuyến tối đa 15 ký tự mỗi tên (khuyến nghị 10)",
       "ja": "現場名・路線名を15文字以内で作成(推奨10文字)しているか",
       "group": "線形 · Tuyến",
       "todos": [],
       "memoHint": "Tên công trường, tên tuyến · số ký tự"
      },
      {
       "key": "2",
       "vi": "Lập tuyến từ yếu tố liền trước đến yếu tố liền sau phạm vi thi công",
       "ja": "施工範囲のひとつ前・ひとつ後の要素で作成する",
       "tip": "Không bắt buộc nếu không có bản vẽ.",
       "todos": [],
       "memoHint": "Phạm vi thi công · yếu tố tuyến đầu / cuối đã lập"
      },
      {
       "key": "3",
       "vi": "Đối chiếu bán kính R và tham số A đã nhập với bảng tính tuyến hoặc trắc dọc",
       "ja": "線形の入力数値(半径・パラメータ)は、線形計算書や縦断図と一致しているか",
       "todos": [],
       "memoHint": "Đường cong · R, A đã nhập · tài liệu dùng để so"
      },
      {
       "key": "4",
       "vi": "So tọa độ chính của yếu tố tuyến và cọc đã tính với bảng tính hoặc bản vẽ tuyến (sai lệch trong ±1 mm)",
       "ja": "「計算結果の要素・測点座標」と「線形計算書や線形図」の主要座標が一致しているか(±1mm以内)",
       "todos": [],
       "memoHint": "Nguồn đối chiếu · yếu tố hoặc cọc lệch nhiều nhất · chênh lệch (mm)"
      },
      {
       "key": "5",
       "vi": "Dùng 線形確認 để đối chiếu tuyến với bình đồ",
       "ja": "SiTECH３D線形確認で平面図と線形が一致しているか",
       "todos": [],
       "memoHint": "Tờ bình đồ · đoạn tuyến đã kiểm · kết quả"
      },
      {
       "key": "6",
       "vi": "Đối chiếu tên cọc đã tạo với bản vẽ thiết kế hoặc bảng tính tuyến",
       "ja": "作成した測点名が「設計図」や「線形計算書」と一致しているか",
       "group": "測点名 · Tên cọc",
       "todos": [],
       "memoHint": "Đoạn đã kiểm · tên cọc trên tài liệu / trong dữ liệu"
      },
      {
       "key": "7",
       "vi": "Kiểm tra định dạng tên cọc theo hồ sơ (2NO, KNO…)",
       "ja": "測点名形式が一致するか(2NOやKNO)",
       "tip": "Phần mềm có thể không hỗ trợ một số định dạng.",
       "todos": [],
       "memoHint": "Quy ước tên cọc · tên mẫu · ngoại lệ (nếu có)"
      },
      {
       "key": "8",
       "vi": "Đối chiếu tên cọc tại các điểm chủ yếu của từng yếu tố tuyến",
       "ja": "各要素の測点名が一致するか",
       "todos": [],
       "memoHint": "Điểm chủ yếu · tên cọc trên tài liệu / trong dữ liệu"
      },
      {
       "key": "9",
       "vi": "Đối chiếu tên cọc giữa cung tròn đơn (SP hoặc MC) với hồ sơ",
       "ja": "単円の役杭名(SPかMC)が一致しているか",
       "todos": [],
       "memoHint": "Đường cong · tên cọc SP/MC trên bản vẽ / trong dữ liệu"
      },
      {
       "key": "10",
       "vi": "Đặt Break tại điểm đứt lý trình và so tên cọc với bản vẽ",
       "ja": "必要箇所にブレーキ設定をして、測点名が図面と一致しているか",
       "group": "ブレーキ · Đứt lý trình",
       "todos": [],
       "memoHint": "Vị trí Break · tên cọc ngay trước / sau"
      },
      {
       "key": "11",
       "vi": "Kiểm tra bên trái, bên phải, dấu ± và tên từng cọc",
       "ja": "右左(±)測点の間違いがないか(測点名も含む)",
       "group": "堰堤 · Đập (đập ổn định lòng sông, tường đứng)",
       "todos": [],
       "memoHint": "Cọc · trái/phải · dấu ± và tên cọc"
      }
     ],
     "review": {
      "id": "1-1",
      "vi": "Kiểm tra bình đồ",
      "short": "Kiểm tra bình đồ",
      "ja": "手順2【メイン・補助】",
      "flow": "Kiểm tra các mục người lập đã đánh 〇. Chọn ○ nếu đạt, 修正 nếu cần sửa. Người lập sửa xong sẽ gửi lại ở lần kiểm tiếp theo."
     }
    },
    {
     "id": "1-2",
     "builtin": true,
     "who": "me",
     "vi": "Lập trắc dọc",
     "short": "Lập trắc dọc",
     "ja": "手順3 縦断作業【作成者】",
     "flow": "Lập dữ liệu → Tự kiểm tra (lần 1·2·3) → Gửi yêu cầu kiểm tra",
     "items": [
      {
       "key": "0",
       "vi": "Lập trắc dọc từ điểm đổi dốc liền trước đến điểm liền sau phạm vi thi công",
       "ja": "施工範囲の前後縦断変化点で作成しているか",
       "tip": "Nếu có đường cong đứng, lấy trọn đường cong. Không bắt buộc nếu không có bản vẽ.",
       "todos": [],
       "memoHint": "Điểm đổi dốc đầu / cuối · phạm vi đường cong đứng (nếu có)"
      },
      {
       "key": "1",
       "vi": "Kiểm tra số liệu đã nhập cho điểm đổi dốc và đường cong đứng",
       "ja": "縦断変化点とバーチカルの入力内容は間違いないか",
       "todos": [],
       "memoHint": "Lý trình, cao độ điểm đổi dốc · thông số đường cong đứng"
      },
      {
       "key": "2",
       "vi": "Kiểm tra lý trình điểm đổi dốc sau khi áp dụng Break",
       "ja": "ブレーキを加味した変化点になっているか",
       "todos": [],
       "memoHint": "Vị trí Break · lý trình điểm đổi dốc sau khi điều chỉnh"
      },
      {
       "key": "3",
       "vi": "Dùng 計画高確認 để so cao độ thiết kế tính được với trắc dọc",
       "ja": "計画高確認にて計算結果と縦断図数値に相違が無いか確認",
       "tip": "Nếu phần mềm không kiểm tra được, đối chiếu bằng mắt.",
       "todos": [],
       "memoHint": "Cọc · cao độ tính / trên trắc dọc (m) · cách kiểm"
      },
      {
       "key": "4",
       "vi": "Đối chiếu các điểm thay đổi siêu cao và mở rộng với trắc dọc",
       "ja": "入力した片勾配や拡幅の変化点が縦断図と一致しているか",
       "tip": "Kẻ đường dóng đứng tại từng điểm thay đổi để phát hiện chênh lệch nhỏ.",
       "todos": [],
       "memoHint": "Điểm đổi siêu cao / mở rộng · lý trình trên trắc dọc / trong dữ liệu"
      }
     ],
     "review": {
      "id": "1-3",
      "vi": "Kiểm tra trắc dọc",
      "short": "Kiểm tra trắc dọc",
      "ja": "手順4【メイン・補助】",
      "flow": "Kiểm tra các mục người lập đã đánh 〇. Chọn ○ nếu đạt, 修正 nếu cần sửa. Người lập sửa xong sẽ gửi lại ở lần kiểm tiếp theo."
     }
    },
    {
     "id": "1-4",
     "builtin": true,
     "who": "me",
     "vi": "Trắc ngang: lập mẫu 1 cọc",
     "short": "Lập mẫu 1 cọc",
     "ja": "手順5 横断(1測点)【作成者】",
     "flow": "Chọn cọc có nhiều hình dạng nhất → lập đủ các lớp → Tự kiểm tra (lần 1·2·3) → Gửi yêu cầu kiểm tra",
     "items": [
      {
       "key": "0",
       "vi": "Đối chiếu kích thước và độ dốc từng lớp thiết kế với trắc ngang",
       "ja": "各計画層の形状(サイズ・勾配)が横断図の数値と一致しているか",
       "tip": "Phải kiểm tra mọi vị trí có ghi số liệu.",
       "todos": [],
       "memoHint": "Cọc mẫu · lớp · kích thước, độ dốc đã đối chiếu"
      },
      {
       "key": "1",
       "vi": "So kích thước đã dựng với số liệu trên bản vẽ kết cấu",
       "ja": "構造図の数値と一致しているか",
       "tip": "Hỏi lại nếu hình vẽ khác kích thước ghi trên bản vẽ.",
       "todos": [],
       "memoHint": "Cọc mẫu · chi tiết kết cấu · kích thước trên bản vẽ / trong dữ liệu"
      },
      {
       "key": "2",
       "vi": "Kiểm tra vị trí từng lớp thiết kế theo CL và FH",
       "ja": "各計画層の位置(離れ・比高)が間違っていないか",
       "todos": [],
       "memoHint": "Cọc mẫu · lớp · điểm chuẩn · khoảng cách ngang và chênh cao (m)"
      },
      {
       "key": "3",
       "vi": "Rà soát các lớp thiết kế để phát hiện lớp thừa hoặc thiếu",
       "ja": "作成した計画層に過不足がないか",
       "todos": [],
       "memoHint": "Cọc mẫu · lớp theo thiết kế / lớp đã lập"
      },
      {
       "key": "4",
       "vi": "So cao độ đã dựng với cao độ ghi trên trắc ngang",
       "ja": "作成形状が横断図の旗揚げ高さと一致しているか",
       "todos": [],
       "memoHint": "Cọc mẫu · điểm kiểm · cao độ đã lập / ghi trên trắc ngang (m)"
      },
      {
       "key": "5",
       "vi": "So cao độ đã dựng với số ghi trên bản vẽ chi tiết cấu kiện và trắc dọc đáy cống",
       "ja": "作成形状が展開図・管底縦断図の旗揚げ高さと一致しているか",
       "todos": [],
       "memoHint": "Cọc mẫu · tờ bản vẽ · cao độ đã lập / ghi trên bản vẽ (m)"
      },
      {
       "key": "6",
       "vi": "Với MC/MG, đặt 水平長 để cạnh đứng lệch ngang 10 mm",
       "ja": "垂直面は「水平長」に10mmの転びを付けているか",
       "todos": [],
       "memoHint": "Cọc mẫu · cạnh đứng · độ lệch ngang tại 水平長 (mm)"
      }
     ],
     "review": {
      "id": "1-5",
      "vi": "Kiểm tra mẫu 1 cọc",
      "short": "Kiểm tra mẫu 1 cọc",
      "ja": "手順6【メイン・補助】",
      "flow": "Kiểm tra các mục người lập đã đánh 〇. Chọn ○ nếu đạt, 修正 nếu cần sửa. Người lập sửa xong sẽ gửi lại ở lần kiểm tiếp theo."
     }
    },
    {
     "id": "1-6",
     "builtin": true,
     "who": "me",
     "vi": "Trắc ngang: lập mặt cắt tiêu chuẩn",
     "short": "Lập mặt cắt tiêu chuẩn",
     "ja": "手順7 横断(規定)【作成者】",
     "flow": "Lập các mặt cắt tiêu chuẩn → Tự kiểm tra (lần 1·2·3) → Gửi yêu cầu kiểm tra",
     "items": [
      {
       "key": "0",
       "vi": "So kích thước và độ dốc của lớp mới hoặc lớp thay đổi với trắc ngang",
       "ja": "追加・変化する計画層の形状(サイズ・勾配)が横断図の数値と一致しているか ※数字がある箇所は必須",
       "tip": "Phải kiểm tra mọi vị trí có ghi số liệu. Lớp mới là lớp thêm sau bước lập cọc mẫu. Lớp thay đổi có hình dạng khác nhau theo cọc, như mặt đường có siêu cao hoặc mở rộng, tường chắn, rãnh dốc tự do.",
       "todos": [],
       "memoHint": "Cọc · lớp · kích thước, độ dốc đã kiểm"
      },
      {
       "key": "1",
       "vi": "So kích thước đã dựng với số liệu trên bản vẽ kết cấu",
       "ja": "構造図の数値と一致しているか",
       "tip": "Hỏi lại nếu hình vẽ khác kích thước ghi trên bản vẽ.",
       "todos": [],
       "memoHint": "Cọc · lớp · kích thước trên bản vẽ kết cấu / đã lập"
      },
      {
       "key": "2",
       "vi": "Kiểm tra khoảng cách ngang và chênh cao của lớp mới hoặc lớp thay đổi",
       "ja": "追加・変化する計画層の形状(離れ・比高)が間違っていないか",
       "todos": [],
       "memoHint": "Cọc · lớp · khoảng cách ngang, chênh cao (m)"
      },
      {
       "key": "3",
       "vi": "Rà soát lớp thiết kế thừa hoặc thiếu trên từng mặt cắt tiêu chuẩn",
       "ja": "作成した計画層に過不足がないか",
       "todos": [],
       "memoHint": "Mặt cắt · lớp theo thiết kế / lớp đã lập"
      },
      {
       "key": "4",
       "vi": "So cao độ đã dựng với cao độ ghi trên trắc ngang",
       "ja": "作成形状が横断図の旗揚げ高さと一致しているか",
       "todos": [],
       "memoHint": "Cọc · lớp · cao độ đã lập / ghi trên trắc ngang (m)"
      },
      {
       "key": "5",
       "vi": "So cao độ đã dựng với số ghi trên bản vẽ chi tiết cấu kiện và trắc dọc đáy cống",
       "ja": "作成形状が展開図・管底縦断図の旗揚げ高さと一致しているか",
       "todos": [],
       "memoHint": "Cọc · hạng mục · cao độ đã lập / ghi trên bản vẽ (m)"
      },
      {
       "key": "6",
       "vi": "Với MC/MG, đặt 水平長 để cạnh đứng lệch ngang 10 mm",
       "ja": "垂直面は「水平長」に10mmの転びを付けているか",
       "todos": [],
       "memoHint": "Mặt cắt · lớp có cạnh đứng · độ lệch ngang tại 水平長 (mm)"
      }
     ],
     "review": {
      "id": "1-7",
      "vi": "Kiểm tra mặt cắt tiêu chuẩn",
      "short": "Kiểm tra mặt cắt tiêu chuẩn",
      "ja": "手順8【メイン・補助】",
      "flow": "Kiểm tra các mục người lập đã đánh 〇. Chọn ○ nếu đạt, 修正 nếu cần sửa. Người lập sửa xong sẽ gửi lại ở lần kiểm tiếp theo."
     }
    },
    {
     "id": "1-8",
     "builtin": true,
     "who": "me",
     "vi": "Trắc ngang: lập toàn tuyến và cọc bổ sung",
     "short": "Lập toàn tuyến",
     "ja": "手順9 横断(最終)・任意点【作成者】",
     "flow": "Lập toàn bộ cọc, kể cả cọc bổ sung → Tự kiểm tra (lần 1·2·3) → Gửi yêu cầu kiểm tra",
     "items": [
      {
       "key": "0",
       "vi": "Kiểm tra tính liên tục của kích thước và độ dốc từ cọc bổ sung đến cọc liền kề",
       "ja": "任意点の各形状(サイズ・勾配)の整合性がとれているか",
       "group": "計画層 · Lớp thiết kế",
       "todos": [],
       "memoHint": "Cọc bổ sung · lớp · kích thước, độ dốc so với cọc lân cận"
      },
      {
       "key": "1",
       "vi": "Kiểm tra loại mặt cắt (横断種別) đã chọn cho từng bộ phận",
       "ja": "横断種別の設定に誤りが無いか",
       "todos": [],
       "memoHint": "Cọc hoặc đoạn tuyến · 横断種別 đã chọn · căn cứ"
      },
      {
       "key": "2",
       "vi": "Kiểm tra khoảng cách ngang và chênh cao của từng hình đã dựng",
       "ja": "各形状の位置(離れ・比高)が間違っていないか",
       "todos": [],
       "memoHint": "Cọc · điểm chuẩn · khoảng cách ngang, chênh cao (m)"
      },
      {
       "key": "3",
       "vi": "Mở TS出来形設定 để kiểm tra kết nối các điểm cấu thành giữa các mặt cắt",
       "ja": "各形状の構成点は接続されているか(TS出来形設定にて確認)",
       "tip": "Với mặt cắt kép (W), phải nối các hình dạng giống nhau.",
       "group": "構成点 · Điểm cấu thành",
       "todos": [],
       "memoHint": "Từ cọc … đến cọc … · các điểm đã nối"
      },
      {
       "key": "4",
       "vi": "Kiểm tra góc vuông với mái taluy và các bộ phận khác",
       "ja": "法面や他形状と直交しているか",
       "todos": [],
       "memoHint": "Cọc · bộ phận đã kiểm · kết quả"
      },
      {
       "key": "5",
       "vi": "Tạo cọc tại từng vị trí đổi hình dạng trên bình đồ",
       "ja": "平面図にある形状変化点の測点を作成しているか",
       "tip": "Ví dụ, thêm cọc tại hố ga thu nước nếu bề rộng lớp mặt thay đổi ở đó.",
       "todos": [],
       "memoHint": "Tờ bình đồ · vị trí đổi hình dạng · cọc đã thêm"
      },
      {
       "key": "6",
       "vi": "Đối chiếu cọc tại điểm thay đổi với chú dẫn trên bình đồ",
       "ja": "平面図旗揚げと変化測点が一致しているか",
       "todos": [],
       "memoHint": "Vị trí thay đổi · tên cọc trên bình đồ / trong dữ liệu"
      },
      {
       "key": "7",
       "vi": "Xem mô hình 3D để tìm chỗ bất thường",
       "ja": "３Dビューで確認して形状がおかしくないか",
       "tip": "Nếu mái taluy đột ngột thụt vào, không thể thi công như vậy, hãy chụp màn hình, báo cáo và hỏi khách hàng.",
       "group": "3D・勾配 · Xem 3D, độ dốc",
       "todos": [],
       "memoHint": "Đoạn đã xem · chỗ bất thường: vị trí, ảnh, nội dung đã hỏi (nếu có)"
      },
      {
       "key": "8",
       "vi": "So độ dốc đã dựng với kết quả tính trắc dọc",
       "ja": "縦断の計算結果と作成形状の勾配が一致しているか",
       "todos": [],
       "memoHint": "Đoạn giữa hai cọc · độ dốc hình dạng / độ dốc tính từ trắc dọc"
      },
      {
       "key": "9",
       "vi": "Tạo cọc tại các điểm thay đổi siêu cao và mở rộng",
       "ja": "勾配拡幅変化点の測点を作成したか",
       "todos": [],
       "memoHint": "Siêu cao hay mở rộng · lý trình · cọc đã thêm"
      },
      {
       "key": "10",
       "vi": "Đối chiếu cọc tại điểm đổi hình dạng với bản vẽ chi tiết cấu kiện",
       "ja": "形状が変化する測点が展開図と一致しているか",
       "group": "展開図 · Chi tiết cấu kiện",
       "todos": [],
       "memoHint": "Hạng mục · cọc đổi hình dạng trên bản vẽ chi tiết cấu kiện / trong dữ liệu"
      },
      {
       "key": "11",
       "vi": "So cao độ đã dựng với cao độ ghi trên bản vẽ chi tiết cấu kiện",
       "ja": "「作成形状高さ」と「展開図旗揚げ高さ」が一致しているか",
       "tip": "Vẫn phải kiểm tra tại điểm thay đổi dù bản vẽ không ghi cao độ.",
       "todos": [],
       "memoHint": "Cọc đổi hình dạng · cao độ đã lập / ghi trên bản vẽ chi tiết cấu kiện (m)"
      },
      {
       "key": "12",
       "vi": "Kiểm tra cao độ đã dựng trong đoạn đường cong đứng",
       "ja": "バーチカル区間の形状で高さを確認しているか",
       "tip": "Nếu cao độ kết cấu trên cùng tuyến bị kéo theo đường cong đứng, hãy kiểm tra việc bổ sung cọc hoặc chỉnh cao độ móng.",
       "group": "バーチカル・折れ点 · Đường cong đứng, điểm gãy",
       "todos": [],
       "memoHint": "Phạm vi đường cong đứng · cọc, cao độ đã kiểm · chỗ đã chỉnh (nếu có)"
      },
      {
       "key": "13",
       "vi": "Tạo cọc ngay trước và ngay sau điểm gãy",
       "ja": "折れ点の前後に測点を作成したか",
       "todos": [],
       "memoHint": "Lý trình điểm gãy · tên cọc trước / sau"
      },
      {
       "key": "14",
       "vi": "Kiểm tra hiện tượng xoắn mặt tại điểm gãy",
       "ja": "折れ点部の形状がねじれていないか",
       "todos": [],
       "memoHint": "Điểm gãy · lớp đã xem · kết quả"
      },
      {
       "key": "15",
       "vi": "Với MC/MG, thay mặt cắt kép (W) bằng hai cọc cách nhau 10 mm dọc tuyến",
       "ja": "W断面ではなく10mm離れで測点を作成しているか",
       "group": "MC/MG · Dữ liệu máy thi công",
       "todos": [],
       "memoHint": "Cặp cọc thay cho mặt cắt W · khoảng cách dọc tuyến (mm)"
      },
      {
       "key": "16",
       "vi": "Với MC/MG, đặt 水平長 để cạnh đứng lệch ngang 10 mm",
       "ja": "垂直面は「水平長」に10mmの転びを付けているか",
       "todos": [],
       "memoHint": "Cọc · lớp có cạnh đứng · độ lệch ngang tại 水平長 (mm)"
      }
     ],
     "review": {
      "id": "1-9",
      "vi": "Kiểm tra toàn tuyến",
      "short": "Kiểm tra toàn tuyến",
      "ja": "手順10【メイン・補助】",
      "flow": "Kiểm tra các mục người lập đã đánh 〇. Chọn ○ nếu đạt, 修正 nếu cần sửa. Người lập sửa xong sẽ gửi lại ở lần kiểm tiếp theo."
     }
    }
   ]
  }
 ]
};
