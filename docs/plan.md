# Kế hoạch CRM cho đội sales nhỏ (3–10 người, Việt Nam)


## 1. Mục tiêu

Đội hay quên lời đã hứa với khách và không biết deal nào đang nằm im, vì thông tin nằm rải rác ở Zalo, email, ghi chú cuộc gọi và trong đầu mỗi người.

App giải quyết bằng ba việc:
1. Dán nội dung vào, AI rút ra khách, deal, lời hứa và bước tiếp theo. Người dùng duyệt rồi mới lưu.
2. Màn hình **Hôm nay** cho biết việc phải làm, lời hứa quá hạn và deal nằm im.
3. Trợ lý AI trả lời câu hỏi về khách, ví dụ "chuẩn bị cho mình cuộc gọi với chị Hà".

## 2. Các quyết định đã chốt

| Chủ đề | Quyết định |
|---|---|
| Khách hàng | Có cả công ty (nhiều người liên hệ) lẫn cá nhân |
| Giai đoạn deal | Mới liên hệ → Đang trao đổi → Đã gửi báo giá → Đang thương lượng → Thắng / Thua. Owner sửa được sau này |
| Deal "nằm im" | 7 ngày không có hoạt động mới thì cảnh báo vàng. Con số đổi được trong Cài đặt |
| Nhắc việc | Chỉ trong app, qua màn hình "Hôm nay". Chưa có email hay Zalo |
| Khách mới | Người dán nội dung vào là người phụ trách. Owner chuyển được |
| Khách trùng | Nếu khách đã có người khác phụ trách, chỉ báo "khách đã có người phụ trách" và không lộ nội dung. Có nút gửi yêu cầu cho owner |
| Trợ lý AI | Chỉ đọc và trả lời. Không tự sửa dữ liệu |
| Đăng nhập | Email + mật khẩu. Owner mời nhân viên qua email |
| Fathom | Chưa ai dùng, nên làm ở giai đoạn sau |
| Ảnh chụp màn hình | Giai đoạn đầu chỉ văn bản. Ảnh thêm sau |
| Bảo mật nội dung | Gửi nguyên văn cho Claude API. Ô dán có dòng cảnh báo "đừng dán số thẻ, mật khẩu" |
| Ngôn ngữ | Tiếng Việt mặc định, có nút chuyển sang tiếng Anh |
| Đưa lên mạng | **Railway** (thay cho Vercel). Railway chạy app như một máy chủ luôn bật, nên việc nhận cuộc gọi từ Fathom sau này cũng đơn giản. Các khóa bí mật (Claude API, Supabase) đặt trong phần Variables của Railway, không nằm trong code |

**Điều mình tự giả định (bạn sửa nếu không đúng):**
- Một deal có tên, giá trị (VND), giai đoạn, người phụ trách, ngày hoạt động gần nhất.
- Chỉ có một đội cho mỗi bản cài, chưa làm nhiều công ty dùng chung.
- Bản đầu chạy trên máy tính, dùng được trên điện thoại nhưng chưa tối ưu riêng.
- Nội dung bạn dán vào là tiếng Việt, đôi khi lẫn tiếng Anh. AI trả lời bằng ngôn ngữ đang chọn trong app.

## 3. Các màn hình

1. **Đăng nhập** và **nhận lời mời** (đặt mật khẩu).
2. **Hôm nay** (màn hình chính): lời hứa tới hạn hoặc quá hạn, deal nằm im, bước tiếp theo.
3. **Dán nội dung**: ô dán chat, email hoặc ghi chú, rồi nút "Phân tích".
4. **Duyệt kết quả AI**: hiện những gì AI rút ra (khách, deal, lời hứa, bước tiếp theo). Người dùng sửa, bấm Duyệt hoặc Bỏ. Chỉ khi duyệt mới lưu.
5. **Danh sách khách**, tìm kiếm.
6. **Trang một khách**: người liên hệ, các deal, dòng thời gian trao đổi, lời hứa.
7. **Bảng deal** (các cột theo giai đoạn).
8. **Trợ lý AI**: khung chat, hỏi về khách.
9. **Nhóm** (chỉ owner): mời nhân viên, xem danh sách, chuyển khách giữa người, xử lý yêu cầu.
10. **Cài đặt** (chỉ owner): số ngày coi là nằm im, tên các giai đoạn.
11. **Hộp thư cuộc gọi** (giai đoạn sau): các cuộc gọi Fathom chưa biết thuộc khách nào.
12. **Nút VI / EN** trên mọi màn hình.

## 4. Dữ liệu cần lưu

Nói đơn giản: mỗi mục dưới đây là một "bảng" trong Supabase, giống một sheet Excel.

- **Đội** (team): tên đội, số ngày coi là nằm im.
- **Thành viên**: ai thuộc đội nào, vai trò (owner hoặc member).
- **Lời mời**: email đã mời, trạng thái.
- **Khách hàng**: loại (công ty hoặc cá nhân), tên, điện thoại, email, Zalo, ghi chú, **người phụ trách**.
- **Người liên hệ**: người nằm trong một công ty (tên, chức vụ, số điện thoại).
- **Deal**: thuộc khách nào, tên, giá trị VND, giai đoạn, người phụ trách, **ngày hoạt động gần nhất**.
- **Trao đổi** (một lần chat, email, cuộc gọi, ghi chú): nguồn, nội dung gốc, tóm tắt, ngày.
- **Lời hứa / bước tiếp theo**: thuộc deal nào, ai hứa (mình hay khách), nội dung, hạn, đã xong chưa.
- **Bản nháp chờ duyệt**: kết quả AI rút ra, chưa lưu chính thức, ai tạo.
- **Yêu cầu truy cập**: nhân viên xin phụ trách một khách đã có người khác.
- **Hội thoại trợ lý**: lịch sử hỏi đáp (tùy chọn, có thể bỏ ở bản đầu).
- **Kết nối Fathom** (giai đoạn sau): ai đã kết nối.

## 5. Ai được làm gì

| Việc | Owner | Member |
|---|---|---|
| Xem khách, deal, lời hứa | Tất cả | Chỉ của mình phụ trách |
| Dán nội dung, duyệt, tạo khách | Có | Có (mình thành người phụ trách) |
| Sửa khách, deal | Tất cả | Chỉ của mình |
| Chuyển khách sang người khác | Có | Không |
| Mời hoặc xóa thành viên | Có | Không |
| Đổi cài đặt (giai đoạn, số ngày nằm im) | Có | Không |
| Xử lý yêu cầu truy cập | Có | Chỉ gửi yêu cầu |
| Trợ lý AI | Hỏi trên mọi dữ liệu | Hỏi chỉ trên dữ liệu của mình |

**Cách làm cho chắc chắn:** quy tắc "member chỉ thấy khách mình phụ trách" được đặt ngay trong database (Supabase gọi là Row Level Security). Giống như thủ kho chỉ đưa đúng ngăn bạn được phép mở, kể cả khi giao diện có lỗi. Trợ lý AI cũng chỉ được đọc những gì chính người hỏi được xem, vì nó chạy bằng quyền của người hỏi.

## 6. Thứ tự làm, từng bước nhỏ, bước nào cũng kiểm tra được

**Bước 0. Khung trống lên mạng.** Tạo dự án Next.js, nối Supabase, đưa lên Railway (tự cập nhật mỗi khi code mới được đẩy lên GitHub), có nút VI / EN.
*Kiểm tra:* mở đường link Railway thấy trang chào, bấm VI / EN chữ đổi.

**Bước 1. Đăng nhập, đội, vai trò, lời mời.**
*Kiểm tra:* owner mời một email, người đó đặt mật khẩu và vào được. Member không thấy trang "Nhóm".

**Bước 2. Khách và deal nhập tay, kèm quy tắc quyền xem.**
*Kiểm tra:* dùng hai tài khoản member. Mỗi người chỉ thấy khách của mình, owner thấy cả hai.

**Bước 3. Màn hình "Hôm nay" và cảnh báo nằm im.**
*Kiểm tra:* tạo deal giả có ngày hoạt động cách đây 8 ngày, deal đó hiện cảnh báo vàng. Hoạt động mới thì cảnh báo mất.

**Bước 4. Lời hứa và bước tiếp theo nhập tay.**
*Kiểm tra:* thêm lời hứa có hạn hôm qua, nó hiện "quá hạn" ở màn hình Hôm nay. Bấm xong thì biến mất.

**Bước 5. Dán nội dung, AI rút thông tin, màn hình duyệt.** Khóa Claude API chỉ nằm trên máy chủ, không lộ ra trình duyệt.
*Kiểm tra:* dán một đoạn chat Zalo mẫu, AI đề xuất đúng khách, deal, lời hứa. Chưa bấm Duyệt thì database chưa có gì. Bấm Duyệt thì dữ liệu xuất hiện ở các màn hình trên.

**Bước 6. Xử lý khách trùng và yêu cầu truy cập.**
*Kiểm tra:* A dán chat về khách của B, A chỉ thấy thông báo "đã có người phụ trách" mà không thấy nội dung. Owner thấy yêu cầu và xử lý được.

**Bước 7. Trợ lý AI chỉ đọc.**
*Kiểm tra:* hỏi "chuẩn bị cho mình cuộc gọi với chị Hà" ra bản tóm tắt đúng (lịch sử, lời hứa còn dở, gợi ý câu hỏi). Member hỏi về khách của người khác thì trợ lý nói không có thông tin.

**Bước 8. Hoàn thiện cho đội dùng thật.** Dòng cảnh báo khi dán, xử lý lỗi (AI hỏng, mất mạng), kiểm tra trên điện thoại, đủ chữ tiếng Anh, thử với 2 đến 3 người thật trong một tuần.
*Kiểm tra:* đội dùng thật và ghi lại những chỗ vướng.

**Giai đoạn sau (làm khi bước 0–8 đã ổn):**
- **Bước 9. Fathom:** cuộc gọi tự chảy vào. Cuộc gọi không biết thuộc khách nào thì vào Hộp thư cuộc gọi để người dùng duyệt, vẫn theo nguyên tắc "xem rồi mới lưu".
- **Bước 10. Ảnh chụp màn hình** để AI đọc.
- **Bước 11. Nhắc việc qua email** nếu đội thấy cần.

## 7. Việc bạn cần chuẩn bị (mình sẽ hướng dẫn từng bước khi tới lúc)

- Tài khoản Supabase (có gói miễn phí), Railway (tính tiền theo mức dùng, có thể cần nạp một khoản nhỏ) và GitHub (đã có).
- Một khóa Claude API (có tính phí theo mức dùng, đội nhỏ thường thấp).
- Vài đoạn chat Zalo hoặc email mẫu đã **xóa thông tin thật**, để thử bước 5.

## 8. Rủi ro cần để ý

- **Zalo:** không có cách nối tự động dễ dàng, nên mới dùng cách dán. Đây là lựa chọn có chủ ý.
- **AI có thể hiểu sai:** vì vậy luôn có màn hình duyệt trước khi lưu.
- **Quyền riêng tư của khách:** nội dung gửi sang Claude API. Nên xem lại chính sách riêng tư với khách (luật bảo vệ dữ liệu cá nhân của Việt Nam).
- **Làm quá nhiều một lúc:** đã chia nhỏ để mỗi bước xong là dùng được, giúp bạn giữ nhịp.

## 9. Cách kiểm tra tổng thể

Sau mỗi bước chạy phần "Kiểm tra" ở trên bằng ít nhất 2 tài khoản (1 owner, 1 member). Sau bước 8 chạy lại toàn bộ chuỗi: mời người → dán chat → duyệt → thấy ở Hôm nay → hỏi trợ lý.
