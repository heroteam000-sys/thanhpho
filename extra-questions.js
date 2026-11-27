// Mỗi mục gồm câu hỏi, bốn lựa chọn, vị trí đáp án đúng, giải thích và lời đọc tiếng Anh tùy chọn.
const MORE=[[
['Thiết bị nào phát ra âm thanh?',['Loa','Bàn phím','Chuột','Máy in'],0,'Loa phát ra âm thanh.'],
['Máy in dùng để làm gì?',['In nội dung ra giấy','Gõ chữ','Di chuyển con trỏ','Phát nhạc'],0,'Máy in đưa nội dung ra giấy.'],
['Trước khi chạm vào thiết bị điện em cần làm gì?',['Giữ tay khô','Làm ướt tay','Kéo dây điện','Tự tháo vỏ máy'],0,'Tay khô giúp sử dụng thiết bị điện an toàn hơn.'],
['Tệp trên máy tính có thể chứa gì?',['Văn bản hoặc hình ảnh','Nước uống','Bàn học','Cây xanh'],0,'Tệp có thể chứa văn bản, hình ảnh và dữ liệu khác.'],
['Thư mục giúp em làm gì?',['Sắp xếp tệp','Làm sạch bàn phím','Tắt điện','Tăng âm lượng'],0,'Thư mục giúp tổ chức và tìm tệp.'],
['Khi viết tin nhắn cho bạn, em nên…',['Nói lịch sự','Chế giễu bạn','Viết thông tin riêng của bạn','Gửi tin không rõ nguồn'],0,'Hãy giao tiếp lịch sự trên mạng.'],
['Em nhận được liên kết lạ hứa tặng quà. Em nên…',['Hỏi người lớn trước khi mở','Bấm ngay','Gửi mật khẩu','Chia sẻ mọi người'],0,'Không vội mở liên kết lạ.'],
['Thông tin nào cần giữ riêng tư?',['Địa chỉ nhà','Tên môn học','Màu yêu thích','Tên con vật'],0,'Địa chỉ nhà là thông tin cá nhân.'],
['Khi sử dụng hình ảnh do bạn tạo, em nên…',['Xin phép và ghi nguồn phù hợp','Nhận là của mình','Xóa tên bạn','Tự ý bán'],0,'Tôn trọng tác giả và quyền sử dụng.'],
['Nếu máy tính gặp sự cố, học sinh nên…',['Báo giáo viên','Tự tháo dây điện','Đổ nước lên máy','Tự mở thùng máy'],0,'Báo người có trách nhiệm để được hỗ trợ.'] ],[
['“Apple” là gì?',['Quả táo','Quyển vở','Cái bàn','Con mèo'],0,'Apple nghĩa là quả táo.','Apple'],
['“Cat” là con gì?',['Con mèo','Con chó','Con chim','Con cá'],0,'Cat nghĩa là con mèo.','Cat'],
['Which is a colour?',['Blue','Book','Bird','School'],0,'Blue là màu xanh.','Blue'],
['“Please” thường thể hiện điều gì?',['Sự lịch sự','Lời chào tạm biệt','Một con số','Tên đồ vật'],0,'Please thường dùng để đề nghị lịch sự.','Please'],
['What is your name? Chọn câu trả lời.',['My name is An.','I am ten books.','It is a pencil.','This is blue.'],0,'My name is An: Tôi tên là An.','What is your name? My name is An.'],
['How many? ⭐⭐⭐⭐',['Four','One','Two','Three'],0,'Four nghĩa là bốn.','Four stars'],
['Chọn từ chỉ người giáo viên.',['Teacher','River','Window','Milk'],0,'Teacher nghĩa là giáo viên.','Teacher'],
['What do you drink?',['Water','Book','Pencil','Desk'],0,'Water là nước uống.','Water'],
['“Goodbye!” là lời gì?',['Tạm biệt','Chào buổi sáng','Cảm ơn','Xin lỗi'],0,'Goodbye là lời tạm biệt.','Goodbye'],
['“I like reading.” nghĩa là gì?',['Tôi thích đọc sách','Tôi thích bơi','Tôi đang ngủ','Tôi đi xe'],0,'Reading là hoạt động đọc.','I like reading.'] ],[
['“Mouse” trong Tin học là gì?',['Chuột máy tính','Màn hình','Cái bàn','Máy in'],0,'Mouse là chuột máy tính.','Computer mouse'],
['Chọn từ chỉ máy tính.',['Computer','Flower','Orange','Bird'],0,'Computer nghĩa là máy tính.','Computer'],
['“Keep your password private” nhắc em điều gì?',['Giữ kín mật khẩu','Chia sẻ mật khẩu','Đăng địa chỉ nhà','Bấm liên kết lạ'],0,'Không chia sẻ mật khẩu tùy tiện.','Keep your password private.'],
['“Plant a tree” là việc làm nào?',['Trồng cây','Bẻ cây','Vứt rác','Khóa cửa'],0,'Plant a tree: trồng một cây.','Plant a tree.'],
['Chọn câu khuyến khích tái sử dụng.',['Reuse the paper.','Waste the paper.','Throw it anywhere.','Break the book.'],0,'Reuse the paper: tái sử dụng giấy.','Reuse the paper.'],
['“A safe website” là gì?',['Một trang web an toàn','Một cái bàn xanh','Một cuốn sách cũ','Một con sông'],0,'Safe nghĩa là an toàn.','A safe website'],
['“Help a friend” nghĩa là gì?',['Giúp đỡ bạn','Trêu chọc bạn','Bỏ mặc bạn','Lấy đồ của bạn'],0,'Help a friend: giúp một người bạn.','Help a friend.'],
['Chọn câu lịch sự khi xin giúp đỡ.',['Can you help me, please?','Give me now!','You are a book.','I am a window.'],0,'Can you help me, please? là lời nhờ giúp đỡ lịch sự.','Can you help me, please?'],
['“Turn off the light” nghĩa là gì?',['Tắt đèn','Bật vòi nước','Mở sách','Vẽ cây'],0,'Turn off the light là tắt đèn.','Turn off the light.'],
['“A digital citizen” là ai?',['Công dân số','Đầu bếp','Bác sĩ','Họa sĩ'],0,'Digital citizen nghĩa là công dân số.','A digital citizen'] ],[
['Ông Ích Đường quê ở làng nào, nay thuộc phường Cẩm Lệ?',['Phong Lệ','Kim Liên','Đường Lâm','Vạn Phúc'],0,'Ông Ích Đường quê làng Phong Lệ.'],
['Hội làng gắn với khu vực Khuê Trung có tên là gì?',['Hội làng Khuê Trung','Hội Lim','Hội Gióng','Hội đền Hùng'],0,'Hội làng Khuê Trung là hoạt động văn hóa địa phương.'],
['Hội làng Khuê Trung năm 2026 được tổ chức tại khu di tích nào?',['Nghĩa Trủng Hòa Vang','Văn Miếu Quốc Tử Giám','Cố đô Hoa Lư','Đền Hùng'],0,'Hội làng năm 2026 tổ chức tại khu vực Nghĩa Trủng Hòa Vang.'],
['Di chỉ Chăm Phong Lệ gắn với nền văn hóa nào?',['Chăm Pa','La Mã','Ai Cập cổ đại','Maya'],0,'Di chỉ Chăm Phong Lệ gắn với văn hóa Chăm Pa.'],
['Bánh khô mè gắn với làng nghề truyền thống địa phương nào?',['Cẩm Lệ','Đồng Hồ','Bát Tràng','Vạn Phúc'],0,'Bánh khô mè là một sản phẩm làng nghề ở Cẩm Lệ.'],
['Theo giới thiệu của phường, dòng sông mang tên địa phương là…',['Sông Cẩm Lệ','Sông Hồng','Sông Đồng Nai','Sông Mã'],0,'Sông Cẩm Lệ là một địa danh gắn với địa phương.'],
['Khi đến một khu di tích, em nên…',['Giữ trật tự và tôn trọng cảnh quan','Vẽ lên tường','Hái hoa','Vứt rác'],0,'Hãy giữ trật tự, vệ sinh và tôn trọng di tích.','Please respect the historic site.'],
['“Local history” nghĩa là gì?',['Lịch sử địa phương','Thể thao quốc tế','Toán học','Một loài cây'],0,'Local history nghĩa là lịch sử địa phương.','Local history'],
['“Traditional festival” nghĩa là gì?',['Lễ hội truyền thống','Sân bay','Bàn phím','Thời tiết'],0,'Traditional festival nghĩa là lễ hội truyền thống.','Traditional festival'],
['“Protect our heritage” nhắc em điều gì?',['Bảo vệ di sản','Vẽ bậy lên di tích','Bẻ cây','Xả rác'],0,'Hãy cùng bảo vệ di sản.','Protect our heritage.'] ]];
MORE.forEach((qs,i)=>STAGES[i].questions.push(...qs));
STAGES[3].title='Lịch sử Cẩm Lệ – Đà Nẵng';STAGES[3].description='Khám phá di sản, địa danh và hành động xanh';
