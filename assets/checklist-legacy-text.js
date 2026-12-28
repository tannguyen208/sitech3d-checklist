/* Các bản tiếng Việt MẶC ĐỊNH cũ (trước khi chỉnh câu chữ).
 * Store dùng để nhận ra chữ người dùng chưa tự sửa và thay bằng bản mới trong checklist-data.js.
 * Khóa: "tab:<i>" | "<topicId>" | "<topicId>-<itemKey>" → { trường: [giá trị cũ…] }
 */
const LEGACY_TEXT={
 "tab:0": {
  "sub": [
   "Làm TRƯỚC khi lập dữ liệu. Kết quả kiểm tra: 〇 OK · 差異有 có sai khác · 要相談 cần hỏi · - không có"
  ]
 },
 "0-0-0": {
  "vi": [
   "Xác định bộ bản vẽ cần kiểm tra"
  ],
  "memoHint": [
   "Loại bản vẽ · tên file · số tờ đã nhận và còn thiếu",
   "Bản vẽ đã nhận: loại · số tờ · tên file. VD: 平面 2 tờ, 縦断 1, 横断 12"
  ]
 },
 "0-0-1": {
  "vi": [
   "Đổi file bản vẽ sang .sfc"
  ],
  "tip": [
   "Dùng chức năng 連続図面変換 của A納図"
  ],
  "memoHint": [
   "Tên file đã chuyển sang .sfc · file chưa chuyển được và lý do",
   "Số file đã đổi sang .sfc · file lỗi (nếu có)"
  ]
 },
 "0-0-2": {
  "vi": [
   "Nhập bình đồ, trắc dọc, trắc ngang + bản vẽ cần thiết vào SiTECH 3D"
  ],
  "memoHint": [
   "Các tờ đã nhập vào SiTECH 3D · tờ còn thiếu (nếu có)",
   "Bản vẽ đã nhập · bản vẽ còn thiếu"
  ]
 },
 "0-0-3": {
  "vi": [
   "Đặt tên file: YYMMDD_số thứ tự_tên công trình"
  ],
  "tip": [
   "VD 250304_01_工事名.tsx · số 01 đếm lại mỗi ngày · tên ngắn, không có dấu cách"
  ],
  "memoHint": [
   "Tên file đã lưu, ví dụ 250304_01_工事名.tsx",
   "Tên file đã đặt. VD: 250304_01_工事名.tsx"
  ]
 },
 "0-0-4": {
  "vi": [
   "Có file sim/csv mốc khống chế thì nhập vào"
  ],
  "memoHint": [
   "Tên file sim/csv · số mốc đã nhập"
  ]
 },
 "0-0-5": {
  "vi": [
   "Căn tỷ lệ từng bản vẽ trên SiTECH 3D"
  ],
  "tip": [
   "Không căn trên A納図 vì sẽ lệch nhẹ"
  ],
  "memoHint": [
   "Tờ bản vẽ · kích thước dùng để căn · số đo sau khi căn",
   "Bản vẽ nào căn theo kích thước nào. VD: 横断 theo khoảng cách cọc 20 m"
  ]
 },
 "0-0-6": {
  "vi": [
   "Ghi lại đã căn tỷ lệ bình đồ theo cái gì"
  ],
  "tip": [
   "VD: tọa độ sim, dấu tombo (とんぼ), bản vẽ tuyến, bảng tính tuyến…"
  ],
  "memoHint": [
   "Nguồn căn bình đồ (SIM, とんぼ, bản vẽ hoặc bảng tính tuyến) · các điểm đã dùng",
   "Đã căn theo: tọa độ sim / とんぼ / bản vẽ tuyến / bảng tính tuyến"
  ]
 },
 "0-1-0": {
  "vi": [
   "Đối chiếu tọa độ các yếu tố tuyến và điểm IP đo trên bình đồ với dữ liệu được cấp. Sai số trong phạm vi ±5 mm"
  ],
  "tip": [
   "Ghi lại tài liệu dùng để đối chiếu, VD bảng tọa độ trên bản vẽ"
  ],
  "memoHint": [
   "Tài liệu đối chiếu · yếu tố tuyến hoặc IP có sai số lớn nhất · sai số (mm)",
   "Tài liệu đối chiếu · sai số lớn nhất (mm). VD: bảng tọa độ tờ 2, lớn nhất 3 mm tại IP2",
   "Yếu tố tuyến hoặc IP có sai số lớn nhất · sai số (mm)"
  ]
 },
 "0-1-1": {
  "vi": [
   "Dùng 座標確認 trong SiTECH 3D để đối chiếu vị trí mốc trong 座標管理 với bình đồ. Sai số trong phạm vi ±5 mm"
  ],
  "tip": [
   "Bản vẽ không vẽ mốc thì bỏ qua"
  ],
  "memoHint": [
   "Tên mốc · độ lệch giữa 座標管理 và bình đồ tại từng mốc (mm)",
   "Mốc đã đối chiếu · sai số (mm). VD: KBM1 2 mm, KBM2 1 mm"
  ]
 },
 "0-1-2": {
  "vi": [
   "Kiểm tra tuyến dự kiến tạo và hình dạng phạm vi tạo có vuông góc với nhau không"
  ],
  "tip": [
   "Tuyến và phạm vi lập phải hỏi lại Main"
  ],
  "memoHint": [
   "Tuyến và phạm vi đã xác nhận với Main · đoạn vuông góc hoặc không vuông góc",
   "Tuyến & phạm vi đã xác nhận với Main (ai, ngày)"
  ]
 },
 "0-2-0": {
  "vi": [
   "Đo lý trình cộng dồn / khoảng cách lẻ → kiểm tra tỷ lệ ngang"
  ],
  "memoHint": [
   "Hai cọc dùng để kiểm · khoảng cách ghi và đo (m) · tỷ lệ ngang",
   "Khoảng đã đo → tỷ lệ ngang. VD: 20 m = 1/500"
  ]
 },
 "0-2-1": {
  "vi": [
   "Đo vạch chia trục đứng → kiểm tra tỷ lệ đứng"
  ],
  "memoHint": [
   "Hai vạch cao độ · chênh cao ghi và đo (m) · tỷ lệ đứng",
   "Vạch đã đo → tỷ lệ đứng. VD: 1 m = 1/100"
  ]
 },
 "0-3-0": {
  "vi": [
   "Cao độ thiết kế trên trắc ngang = trên trắc dọc"
  ],
  "memoHint": [
   "Cọc · cao độ thiết kế trên trắc ngang và trắc dọc (m)",
   "Cọc lệch · cao độ trắc ngang / trắc dọc. VD: No.5 12.350 / 12.345"
  ]
 },
 "0-3-1": {
  "vi": [
   "Cao độ FH ghi trên trắc ngang = cao độ đo được trên bản vẽ"
  ],
  "memoHint": [
   "Cọc · FH ghi trên trắc ngang và FH đo được (m)",
   "Cọc lệch · FH ghi / FH đo"
  ]
 },
 "0-3-2": {
  "vi": [
   "Chạy 寸法照査 (kiểm tra kích thước) trên SiTECH 3D"
  ],
  "memoHint": [
   "Phạm vi cọc đã quét · số vị trí báo lệch · cọc cần xem lại (nếu có)",
   "Số chỗ 寸法照査 báo lệch · cọc nào"
  ]
 },
 "0-3-dim": {
  "vi": [
   "① Tự đo và kiểm tra kích thước chưa được 寸法照査 đánh dấu"
  ],
  "memoHint": [
   "Cọc · bộ phận tự đo · kích thước ghi và đo kèm đơn vị",
   "Kích thước đã tự đo: cọc · vị trí · giá trị ghi / đo"
  ]
 },
 "0-3-manual": {
  "vi": [
   "② Tự đo và kiểm tra độ dốc mặt đường, mái taluy và các độ dốc khác chưa được 寸法照査 đánh dấu"
  ],
  "memoHint": [
   "Cọc · bên trái/phải · mặt đường hoặc mái taluy · độ dốc ghi và đo",
   "Độ dốc đã tự đo: cọc · vị trí · giá trị ghi / đo"
  ]
 },
 "0-3-3": {
  "vi": [
   "Sơ đồ vuốt siêu cao (trắc dọc) = độ dốc mặt đường (trắc ngang)"
  ],
  "memoHint": [
   "Cọc · bên trái/phải · độ dốc theo sơ đồ siêu cao và trắc ngang (%)",
   "Cọc có độ dốc mặt đường không khớp sơ đồ siêu cao"
  ]
 },
 "0-3-4": {
  "vi": [
   "Có ghi chú cao độ thì đo lại để kiểm"
  ],
  "memoHint": [
   "Cọc · vị trí ghi chú · cao độ ghi và đo (m)",
   "Ghi chú cao độ đã đo: cọc · giá trị ghi / đo"
  ]
 },
 "0-3-5": {
  "vi": [
   "Chọn đúng chế độ Đường / Sông"
  ],
  "tip": [
   "Đường: nhìn từ điểm đầu → điểm cuối · Sông: nhìn từ thượng lưu → hạ lưu"
  ],
  "memoHint": [
   "Chiều tăng lý trình trên bình đồ · căn cứ chọn 道路 hoặc 河川",
   "Căn cứ chọn chế độ. VD: hướng lý trình trên bình đồ"
  ]
 },
 "0-4-has": {
  "memoHint": [
   "Tên file hoặc số tờ khai triển · hạng mục thể hiện (nếu có)"
  ]
 },
 "0-4-0": {
  "vi": [
   "Chạy 寸法照査 — đặt thuộc tính bản vẽ là 横断"
  ],
  "memoHint": [
   "Tờ đã đặt thuộc tính 横断 · số chỗ báo lệch · vị trí cần xem lại (nếu có)",
   "Số chỗ 寸法照査 báo lệch · vị trí"
  ]
 },
 "0-4-dim": {
  "vi": [
   "① Tự đo và kiểm tra kích thước chưa được 寸法照査 đánh dấu"
  ],
  "memoHint": [
   "Tờ khai triển · vị trí tự đo · kích thước ghi và đo kèm đơn vị",
   "Kích thước đã tự đo: vị trí · giá trị ghi / đo"
  ]
 },
 "0-4-manual": {
  "vi": [
   "② Tự đo và kiểm tra cao độ ghi trên bản vẽ chưa được 寸法照査 đánh dấu"
  ],
  "memoHint": [
   "Tờ khai triển · vị trí tự đo · cao độ ghi và đo (m)",
   "Cao độ đã tự đo: vị trí · giá trị ghi / đo"
  ]
 },
 "0-4-1": {
  "vi": [
   "Cao độ ghi chú / chiều cao đứng trên khai triển = số liệu trắc ngang"
  ],
  "memoHint": [
   "Hạng mục · cọc · cao độ hoặc chiều cao đứng trên khai triển và trắc ngang (m)",
   "Công trình đã đối chiếu (tường chắn…) · chỗ lệch"
  ]
 },
 "tab:1": {
  "sub": [
   "Làm lần lượt Bước 1 → 10. Mỗi mục có tối đa 3 lần kiểm. Khi cần sửa, kiểm lại ở lần tiếp theo. Kết quả lần cuối quyết định tiến độ. Bấm lại để bỏ chọn. 対象外 loại mục khỏi cả hai bước."
  ]
 },
 "1-0": {
  "flow": [
   "Lập → Tự kiểm (cột 1·2·3) → Gửi yêu cầu kiểm tra"
  ]
 },
 "1-1": {
  "flow": [
   "Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo."
  ]
 },
 "1-0-0": {
  "vi": [
   "Tọa độ mốc khớp tài liệu tham chiếu",
   "Tọa độ mốc khớp với tài liệu tham chiếu"
  ],
  "tip": [
   "Nhập tay thì càng phải kiểm kỹ",
   "Đặc biệt cẩn thận khi nhập tay"
  ],
  "group": [
   "基準点 Mốc khống chế"
  ],
  "memoHint": [
   "Tên mốc · nguồn tọa độ · chênh lệch X, Y sau khi nhập (mm)",
   "Mốc đã đối chiếu · tài liệu tham chiếu"
  ]
 },
 "1-0-1": {
  "vi": [
   "Tên công trường / tên tuyến ≤ 15 ký tự (nên ≤ 10)",
   "Tên công trường và tên tuyến không quá 15 ký tự (nên ≤ 10)"
  ],
  "group": [
   "線形 Tuyến"
  ],
  "memoHint": [
   "Tên công trường và tên tuyến · số ký tự của từng tên",
   "Tên đã đặt. VD: 〇〇線 (8 ký tự)"
  ]
 },
 "1-0-2": {
  "vi": [
   "Lập tuyến từ yếu tố ngay trước đến ngay sau phạm vi thi công",
   "Lập tuyến từ yếu tố ngay trước đến yếu tố ngay sau phạm vi thi công"
  ],
  "memoHint": [
   "Phạm vi thi công · yếu tố tuyến đầu và cuối đã lập"
  ],
  "tip": [
   "Không có bản vẽ thì không bắt buộc"
  ]
 },
 "1-0-3": {
  "vi": [
   "Bán kính R, thông số A nhập vào khớp bảng tính tuyến / trắc dọc",
   "Bán kính R và thông số A đã nhập khớp với bảng tính tuyến, trắc dọc"
  ],
  "memoHint": [
   "Đoạn cong · R, A đã nhập · bảng tính hoặc tờ trắc dọc dùng để so",
   "R, A đã nhập · nguồn số liệu"
  ]
 },
 "1-0-4": {
  "vi": [
   "Đối chiếu tọa độ chính của các yếu tố tuyến và cọc trong kết quả tính với bảng tính hoặc bản vẽ tuyến. Sai số trong phạm vi ±1 mm",
   "Tọa độ yếu tố tuyến và cọc trong kết quả tính khớp với bảng tính tuyến hoặc bản vẽ tuyến (sai số ≤ ±1 mm)"
  ],
  "memoHint": [
   "Nguồn đối chiếu · yếu tố hoặc cọc có sai số lớn nhất · sai số (mm)",
   "Sai số lớn nhất (mm) · tại yếu tố / cọc nào",
   "Tài liệu đối chiếu · yếu tố hoặc cọc có sai số lớn nhất · sai số (mm)"
  ]
 },
 "1-0-5": {
  "vi": [
   "Dùng 線形確認: tuyến trùng với bình đồ",
   "Tuyến trùng khớp với bình đồ khi kiểm bằng 線形確認"
  ],
  "memoHint": [
   "Tờ bình đồ · đoạn tuyến đã chồng kiểm bằng 線形確認 · mức độ trùng khớp"
  ]
 },
 "1-0-6": {
  "vi": [
   "Tên cọc khớp bản vẽ thiết kế & bảng tính tuyến",
   "Tên cọc khớp với bản vẽ thiết kế và bảng tính tuyến"
  ],
  "group": [
   "測点名 Tên cọc"
  ],
  "memoHint": [
   "Đoạn đã kiểm · tên cọc trên thiết kế, bảng tính và trong dữ liệu"
  ]
 },
 "1-0-7": {
  "tip": [
   "Có trường hợp không làm được",
   "Có trường hợp phần mềm không làm được"
  ],
  "memoHint": [
   "Quy ước đặt tên cọc · một tên mẫu · ngoại lệ (nếu có)"
  ],
  "vi": [
   "Định dạng tên cọc thống nhất (2NO, KNO…)"
  ]
 },
 "1-0-8": {
  "vi": [
   "Tên cọc tại từng điểm chủ yếu (yếu tố) khớp",
   "Tên cọc tại các điểm chủ yếu của tuyến khớp với tài liệu"
  ],
  "memoHint": [
   "Điểm chủ yếu · tên cọc trên tài liệu và trong dữ liệu"
  ]
 },
 "1-0-9": {
  "vi": [
   "Đường cong tròn đơn: tên cọc chủ yếu (SP hay MC) đúng",
   "Đường cong tròn đơn: tên cọc chủ yếu (SP hoặc MC) khớp với tài liệu"
  ],
  "memoHint": [
   "Đường cong đơn · tên cọc SP hoặc MC theo bản vẽ và trong dữ liệu"
  ]
 },
 "1-0-10": {
  "vi": [
   "Đã đặt Break (đứt lý trình) ở chỗ cần, tên cọc khớp bản vẽ",
   "Đã đặt đứt lý trình (Break) đúng vị trí, tên cọc khớp với bản vẽ"
  ],
  "group": [
   "ブレーキ Đứt lý trình"
  ],
  "memoHint": [
   "Vị trí Break · tên cọc ngay trước và sau chỗ đứt lý trình",
   "Vị trí đã đặt Break · tên cọc trước / sau"
  ]
 },
 "1-0-11": {
  "vi": [
   "Không nhầm cọc bên phải / trái (±), kể cả tên cọc",
   "Không nhầm cọc bên trái / bên phải (±), kể cả tên cọc"
  ],
  "group": [
   "堰堤 Đập (đập ổn định lòng / tường đứng)"
  ],
  "memoHint": [
   "Cọc · bên trái/phải · dấu ± và tên cọc tương ứng"
  ]
 },
 "1-2": {
  "flow": [
   "Lập → Tự kiểm → Gửi yêu cầu kiểm tra"
  ]
 },
 "1-3": {
  "flow": [
   "Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo."
  ]
 },
 "1-2-0": {
  "vi": [
   "Lập từ điểm đổi dốc trước đến sau phạm vi thi công",
   "Lập từ điểm đổi dốc ngay trước đến ngay sau phạm vi thi công"
  ],
  "tip": [
   "Có đường cong đứng thì lấy trọn đoạn đó. Không có bản vẽ thì không bắt buộc",
   "Có đường cong đứng thì lấy trọn cả đường cong. Không có bản vẽ thì không bắt buộc"
  ],
  "memoHint": [
   "Điểm đổi dốc đầu và cuối đã lập · phạm vi đường cong đứng (nếu có)"
  ]
 },
 "1-2-1": {
  "vi": [
   "Số liệu điểm đổi dốc & đường cong đứng nhập đúng",
   "Số liệu điểm đổi dốc và đường cong đứng nhập đúng"
  ],
  "memoHint": [
   "Lý trình và cao độ điểm đổi dốc · thông số đường cong đứng đã nhập"
  ]
 },
 "1-2-2": {
  "vi": [
   "Điểm đổi dốc đã tính tới Break (đứt lý trình)",
   "Điểm đổi dốc đã tính đến đứt lý trình (Break)"
  ],
  "memoHint": [
   "Vị trí Break · lý trình điểm đổi dốc sau khi tính đứt lý trình"
  ]
 },
 "1-2-3": {
  "vi": [
   "Dùng 計画高確認: cao độ thiết kế tính ra = số trên trắc dọc",
   "Cao độ thiết kế tính ra khớp với trắc dọc (kiểm bằng 計画高確認)"
  ],
  "tip": [
   "Phần mềm không làm được thì so bằng mắt",
   "Phần mềm không kiểm được thì so bằng mắt"
  ],
  "memoHint": [
   "Cọc · cao độ tính và cao độ trên trắc dọc (m) · cách kiểm",
   "Cọc lệch · cao độ tính / cao độ trên trắc dọc"
  ]
 },
 "1-2-4": {
  "vi": [
   "Điểm đổi siêu cao & mở rộng khớp trắc dọc",
   "Điểm đổi siêu cao và điểm mở rộng khớp với trắc dọc"
  ],
  "tip": [
   "Hay lệch nhẹ → kẻ đường dóng đứng tại điểm thay đổi để so",
   "Hay bị lệch nhẹ → kẻ đường dóng thẳng đứng tại điểm thay đổi để so"
  ],
  "memoHint": [
   "Điểm đổi siêu cao hoặc mở rộng · lý trình trên trắc dọc và trong dữ liệu",
   "Điểm đổi đã kẻ dóng để so · chỗ lệch"
  ]
 },
 "1-4": {
  "vi": [
   "Trắc ngang: lập 1 cọc"
  ],
  "short": [
   "Lập 1 cọc"
  ],
  "flow": [
   "Chọn cọc có nhiều hình dạng → lập đủ hình dạng → Tự kiểm → Gửi yêu cầu kiểm tra"
  ]
 },
 "1-5": {
  "vi": [
   "Kiểm tra 1 cọc"
  ],
  "short": [
   "Kiểm tra 1 cọc"
  ],
  "flow": [
   "Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo."
  ]
 },
 "1-4-0": {
  "vi": [
   "Kích thước, độ dốc từng lớp thiết kế khớp trắc ngang",
   "Kích thước và độ dốc từng lớp thiết kế khớp với trắc ngang"
  ],
  "tip": [
   "Chỗ nào có ghi số là bắt buộc kiểm",
   "Bắt buộc kiểm tại mọi chỗ có ghi số"
  ],
  "memoHint": [
   "Cọc mẫu · lớp thiết kế · kích thước và độ dốc đã đối chiếu",
   "Cọc đã chọn để lập · lớp đã kiểm"
  ]
 },
 "1-4-1": {
  "vi": [
   "Khớp số liệu bản vẽ kết cấu",
   "Kích thước khớp với bản vẽ kết cấu"
  ],
  "tip": [
   "Hình vẽ và kích thước ghi khác nhau → hỏi",
   "Hình vẽ và số ghi khác nhau → hỏi lại"
  ],
  "memoHint": [
   "Cọc mẫu · chi tiết kết cấu · kích thước trên bản vẽ và trong dữ liệu"
  ]
 },
 "1-4-2": {
  "memoHint": [
   "Cọc mẫu · lớp · điểm làm chuẩn · khoảng cách ngang và chênh cao (m)",
   "Cọc mẫu · lớp · điểm chuẩn · khoảng cách ngang, chênh cao (m)"
  ],
  "vi": [
   "Vị trí từng lớp (khoảng cách ngang, chênh cao) đúng"
  ]
 },
 "1-4-3": {
  "memoHint": [
   "Cọc mẫu · các lớp theo thiết kế và các lớp đã lập"
  ],
  "vi": [
   "Không thừa, không thiếu lớp thiết kế"
  ]
 },
 "1-4-4": {
  "vi": [
   "Cao độ hình dạng = cao độ ghi chú trên trắc ngang",
   "Cao độ hình dạng khớp với cao độ ghi trên trắc ngang"
  ],
  "memoHint": [
   "Cọc mẫu · điểm kiểm · cao độ hình dạng và ghi chú trắc ngang (m)"
  ]
 },
 "1-4-5": {
  "vi": [
   "Cao độ hình dạng = ghi chú trên khai triển / trắc dọc đáy cống",
   "Cao độ hình dạng khớp với cao độ ghi trên khai triển, trắc dọc đáy cống"
  ],
  "memoHint": [
   "Cọc mẫu · tờ khai triển hoặc trắc dọc đáy cống · cao độ ghi và đã lập (m)"
  ]
 },
 "1-4-6": {
  "vi": [
   "MC/MG: mặt thẳng đứng đã cho nghiêng 10mm ở「水平長」",
   "Mặt thẳng đứng đã cho nghiêng 10 mm ở 「水平長」 (dữ liệu MC/MG)"
  ],
  "memoHint": [
   "Cọc mẫu · mặt đứng đã chỉnh · giá trị 水平長 (mm)",
   "Cọc mẫu · mặt đứng · giá trị 水平長 (mm)"
  ]
 },
 "1-6": {
  "flow": [
   "Lập mặt cắt tiêu chuẩn → Tự kiểm → Gửi yêu cầu kiểm tra"
  ]
 },
 "1-7": {
  "flow": [
   "Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo."
  ]
 },
 "1-6-0": {
  "vi": [
   "Lớp bổ sung / lớp thay đổi: kích thước, độ dốc khớp trắc ngang",
   "Kích thước và độ dốc của lớp thêm mới, lớp thay đổi khớp với trắc ngang"
  ],
  "tip": [
   "Bắt buộc kiểm tra tại những vị trí có ghi số. Lớp bổ sung = lớp thêm sau bước 1 cọc. Lớp thay đổi = hình dạng đổi theo từng cọc (lớp mặt có siêu cao/mở rộng, tường chắn, rãnh dốc tự do…)",
   "Bắt buộc kiểm tại mọi chỗ có ghi số. Lớp thêm mới: lớp thêm sau bước mẫu 1 cọc. Lớp thay đổi: lớp đổi hình dạng theo từng cọc (lớp mặt có siêu cao / mở rộng, tường chắn, rãnh độ dốc tự do…)"
  ],
  "memoHint": [
   "Cọc · lớp bổ sung hoặc thay đổi · kích thước và độ dốc đã kiểm"
  ]
 },
 "1-6-1": {
  "vi": [
   "Khớp bản vẽ kết cấu",
   "Kích thước khớp với bản vẽ kết cấu"
  ],
  "tip": [
   "Hình vẽ và kích thước ghi khác nhau → hỏi",
   "Hình vẽ và số ghi khác nhau → hỏi lại"
  ],
  "memoHint": [
   "Cọc · lớp đã thay đổi hoặc bổ sung · kích thước theo chi tiết kết cấu và đã lập"
  ]
 },
 "1-6-2": {
  "vi": [
   "Khoảng cách ngang, chênh cao của lớp bổ sung / thay đổi đúng",
   "Vị trí lớp thêm mới, lớp thay đổi (khoảng cách ngang, chênh cao) đúng"
  ],
  "memoHint": [
   "Cọc · lớp bổ sung hoặc thay đổi · khoảng cách ngang và chênh cao (m)"
  ]
 },
 "1-6-3": {
  "vi": [
   "Không thừa, không thiếu lớp",
   "Không thừa, không thiếu lớp thiết kế"
  ],
  "memoHint": [
   "Mặt cắt tiêu chuẩn · danh sách lớp theo thiết kế và đã lập"
  ]
 },
 "1-6-4": {
  "vi": [
   "Cao độ = ghi chú trên trắc ngang",
   "Cao độ hình dạng khớp với cao độ ghi trên trắc ngang"
  ],
  "memoHint": [
   "Cọc · lớp · cao độ đã lập và ghi chú trắc ngang (m)"
  ]
 },
 "1-6-5": {
  "vi": [
   "Cao độ = ghi chú trên khai triển / trắc dọc đáy cống",
   "Cao độ hình dạng khớp với cao độ ghi trên khai triển, trắc dọc đáy cống"
  ],
  "memoHint": [
   "Cọc · hạng mục · cao độ đã lập và ghi trên khai triển hoặc trắc dọc đáy cống (m)"
  ]
 },
 "1-6-6": {
  "vi": [
   "MC/MG: mặt đứng nghiêng 10mm ở「水平長」",
   "Mặt thẳng đứng đã cho nghiêng 10 mm ở 「水平長」 (dữ liệu MC/MG)"
  ],
  "memoHint": [
   "Mặt cắt tiêu chuẩn · lớp có mặt đứng · giá trị 水平長 (mm)",
   "Mặt cắt · lớp có mặt đứng · giá trị 水平長 (mm)"
  ]
 },
 "1-8": {
  "vi": [
   "Trắc ngang: lập toàn bộ cọc bổ sung (hoàn thiện)"
  ],
  "short": [
   "Lập cọc bổ sung"
  ],
  "flow": [
   "Lập hết cọc bổ sung → Tự kiểm → Gửi yêu cầu kiểm tra"
  ]
 },
 "1-9": {
  "vi": [
   "Kiểm tra hoàn thiện"
  ],
  "short": [
   "Kiểm tra hoàn thiện"
  ],
  "flow": [
   "Kiểm tra từng mục sau khi người lập chọn 〇. Nếu chọn 修正, người lập sửa và gửi lại ở lần tiếp theo."
  ]
 },
 "1-8-0": {
  "vi": [
   "Hình dạng tại cọc bổ sung khớp nhau (kích thước, độ dốc)",
   "Hình dạng tại cọc bổ sung (kích thước, độ dốc) liên tục với các cọc lân cận"
  ],
  "group": [
   "計画層 Lớp thiết kế"
  ],
  "memoHint": [
   "Cọc bổ sung · lớp · kích thước và độ dốc so với các cọc liền kề"
  ]
 },
 "1-8-1": {
  "memoHint": [
   "Cọc hoặc đoạn tuyến · 横断種別 đã chọn · căn cứ lựa chọn"
  ],
  "vi": [
   "Loại mặt cắt (横断種別) đặt đúng"
  ]
 },
 "1-8-2": {
  "vi": [
   "Vị trí (khoảng cách ngang, chênh cao) đúng",
   "Vị trí từng hình dạng (khoảng cách ngang, chênh cao) đúng"
  ],
  "memoHint": [
   "Cọc bổ sung · điểm làm chuẩn · khoảng cách ngang và chênh cao (m)"
  ]
 },
 "1-8-3": {
  "vi": [
   "Điểm đặc trưng đã nối với nhau (xem ở TS出来形設定)",
   "Điểm cấu thành của các hình dạng đã được nối với nhau (kiểm trong TS出来形設定)"
  ],
  "tip": [
   "Mặt cắt W: hình dạng giống nhau thì phải nối",
   "Với mặt cắt kép (W), các hình dạng giống nhau phải được nối"
  ],
  "group": [
   "構成点 Điểm đặc trưng mặt cắt"
  ],
  "memoHint": [
   "Đoạn từ cọc nào đến cọc nào · các điểm đặc trưng đã nối trong TS出来形設定"
  ]
 },
 "1-8-4": {
  "vi": [
   "Vuông góc với mái taluy và các hình dạng khác",
   "Hình dạng vuông góc với mái taluy và các hình dạng khác"
  ],
  "memoHint": [
   "Cọc · mái taluy hoặc bộ phận đã kiểm · kết quả kiểm tra vuông góc"
  ]
 },
 "1-8-5": {
  "vi": [
   "Đã tạo cọc tại chỗ đổi hình dạng trên bình đồ",
   "Đã tạo cọc tại các chỗ đổi hình dạng trên bình đồ"
  ],
  "tip": [
   "VD: bề rộng lớp mặt đổi tại hố ga thu nước → phải thêm cọc",
   "VD: bề rộng lớp mặt thay đổi tại hố ga thu nước → phải thêm cọc"
  ],
  "memoHint": [
   "Cọc đã thêm tại chỗ đổi hình dạng · lý do"
  ]
 },
 "1-8-6": {
  "vi": [
   "Cọc thay đổi khớp ghi chú trên bình đồ",
   "Cọc tại chỗ thay đổi khớp với ghi chú trên bình đồ"
  ],
  "memoHint": [
   "Vị trí thay đổi · tên cọc ghi trên bình đồ và trong dữ liệu"
  ]
 },
 "1-8-7": {
  "vi": [
   "Xem 3D: hình dạng không bất thường",
   "Xem 3D: hình dạng không có chỗ bất thường"
  ],
  "tip": [
   "VD mái taluy bị trượt lùi đột ngột — thực tế không thi công vậy → chụp, báo và hỏi khách hàng",
   "VD: mái taluy bị thụt lùi đột ngột, thực tế không thi công như vậy → chụp ảnh, báo cáo và hỏi khách hàng"
  ],
  "group": [
   "3D・勾配"
  ],
  "memoHint": [
   "Đoạn đã xem 3D · nếu có bất thường, ghi vị trí, ảnh và nội dung đã hỏi",
   "Chỗ bất thường đã chụp · đã hỏi ai"
  ]
 },
 "1-8-8": {
  "vi": [
   "Độ dốc hình dạng = kết quả tính trắc dọc",
   "Độ dốc hình dạng khớp với kết quả tính trắc dọc"
  ],
  "memoHint": [
   "Đoạn giữa hai cọc · độ dốc hình dạng và độ dốc tính từ trắc dọc"
  ]
 },
 "1-8-9": {
  "vi": [
   "Đã tạo cọc tại điểm đổi siêu cao / mở rộng",
   "Đã tạo cọc tại điểm đổi siêu cao và điểm đổi mở rộng"
  ],
  "memoHint": [
   "Loại thay đổi (siêu cao hoặc mở rộng) · lý trình · cọc đã thêm"
  ]
 },
 "1-8-10": {
  "vi": [
   "Cọc đổi hình dạng khớp bản vẽ khai triển",
   "Cọc đổi hình dạng khớp với bản vẽ khai triển"
  ],
  "group": [
   "展開図 Khai triển"
  ],
  "memoHint": [
   "Hạng mục · cọc đổi hình dạng trên khai triển và trong dữ liệu"
  ]
 },
 "1-8-11": {
  "vi": [
   "Cao độ hình dạng = cao độ ghi chú khai triển",
   "Cao độ hình dạng khớp với cao độ ghi trên khai triển"
  ],
  "tip": [
   "Không có ghi chú vẫn phải kiểm điểm thay đổi",
   "Dù không có cao độ ghi vẫn phải kiểm tại điểm thay đổi"
  ],
  "memoHint": [
   "Cọc đổi hình dạng · cao độ đã lập (m) · cao độ ghi trên khai triển (nếu có)"
  ]
 },
 "1-8-12": {
  "vi": [
   "Đã kiểm cao độ trong đoạn đường cong đứng",
   "Đã kiểm cao độ của hình dạng trong đoạn đường cong đứng"
  ],
  "group": [
   "バーチカル・折れ点"
  ],
  "memoHint": [
   "Phạm vi đường cong đứng · cọc và cao độ đã kiểm · điều chỉnh (nếu có)"
  ],
  "tip": [
   "Công trình trên cùng tuyến có thể bị kéo theo đường cong đứng → thêm cọc, sửa cao độ móng…"
  ]
 },
 "1-8-13": {
  "vi": [
   "Đã tạo cọc trước và sau điểm gãy",
   "Đã tạo cọc ngay trước và ngay sau điểm gãy"
  ],
  "memoHint": [
   "Lý trình điểm gãy · tên cọc đã tạo ngay trước và sau"
  ]
 },
 "1-8-14": {
  "memoHint": [
   "Điểm gãy · lớp đã xem · kết quả kiểm tra xoắn giữa hai cọc"
  ],
  "vi": [
   "Hình dạng tại điểm gãy không bị xoắn"
  ]
 },
 "1-8-15": {
  "vi": [
   "Tạo cọc cách 10mm, KHÔNG dùng mặt cắt W",
   "Tạo hai cọc cách nhau 10 mm, KHÔNG dùng mặt cắt kép (W)"
  ],
  "group": [
   "MC/MG"
  ],
  "memoHint": [
   "Cặp cọc thay cho mặt cắt W · khoảng cách thực tế giữa hai cọc (mm)",
   "Cặp cọc thay cho mặt cắt W · khoảng cách thực tế (mm)"
  ]
 },
 "1-8-16": {
  "vi": [
   "Mặt đứng nghiêng 10mm ở「水平長」",
   "Mặt thẳng đứng đã cho nghiêng 10 mm ở 「水平長」"
  ],
  "memoHint": [
   "Cọc · lớp có mặt đứng · giá trị 水平長 sau khi chỉnh (mm)",
   "Cọc · lớp có mặt đứng · giá trị 水平長 (mm)"
  ]
 }
};
