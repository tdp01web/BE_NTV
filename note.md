| Route                    | Mô tả                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------ |
| `/register`              | Đăng ký người dùng mới (chỉ dùng khi tạo tài khoản nhân viên ban đầu hoặc từ admin). |
| `/login`                 | Đăng nhập lấy access token + refresh token.                                          |
| `/refresh-token`         | Lấy lại access token từ refresh token (qua cookie).                                  |
| `/logout`                | Xoá refresh token, đăng xuất khỏi hệ thống.                                          |
| `/forgot-password`       | Gửi email để đặt lại mật khẩu.                                                       |
| `/reset-password/:token` | Dùng token để đặt lại mật khẩu mới.                                                  |
| `/all-users`             | Chỉ admin mới có quyền xem toàn bộ người dùng.                                       |
| `/:id`                   | Lấy thông tin người dùng theo ID.                                                    |
| `/update`                | Cập nhật thông tin của bản thân người dùng.                                          |
| `/block/:id`             | Admin khoá hoặc mở khoá người dùng.                                                  |
| `/password/update`       | Người dùng đổi mật khẩu với mật khẩu cũ.                                             |

//! thông tin học sinh
| Trường | Kiểu dữ liệu | Mô tả |
| --------------------- | ------------------------------------ | -------------------------------------- |
| `name` | `String` | Họ và tên học sinh |
| `dateOfBirth` | `Date` | Ngày sinh |
| `gender` | `String` (enum: "Nam", "Nữ", "Khác") | Giới tính |
| `idCard.number` | `String` | Số CMND/CCCD |
| `idCard.issueDate` | `Date` | Ngày cấp CMND/CCCD |
| `idCard.issuePlace` | `String` | Nơi cấp CMND/CCCD |
| `passport.number` | `String` | Số hộ chiếu |
| `passport.issueDate` | `Date` | Ngày cấp hộ chiếu |
| `passport.issuePlace` | `String` | Nơi cấp hộ chiếu |
| `phone` | `String` | Số điện thoại học sinh |
| `email` | `String` | Email học sinh |
| `address` | `String` | Địa chỉ thường trú (xã - huyện - tỉnh) |
| Trường | Kiểu dữ liệu | Mô tả |
| ------------------------------- | --------------- | ---------------------------------------------- |
| `education.highestLevel` | `String` | Trình độ học vấn cao nhất (VD: THPT, CĐ, ĐH) |
| `education.schoolName` | `String` | Tên trường đã học |
| `education.major` | `String` | Chuyên ngành |
| `education.studyDuration.from` | `Date` | Ngày bắt đầu học |
| `education.studyDuration.to` | `Date` | Ngày kết thúc học |
| `education.educationType` | `String` (enum) | Hệ đào tạo (Chính quy / Liên thông / Tại chức) |
| `education.academicPerformance` | `String` | Học lực (Khá, Giỏi,...) |
| `education.GPA` | `Number` | Điểm trung bình (GPA) |
| `education.graduationYear` | `Number` | Năm tốt nghiệp |
| Trường | Kiểu dữ liệu | Mô tả |
| ----------------------------------------------------- | ------------ | ---------------------------------------------- |
| `parents.father.name` | `String` | Họ tên cha |
| `parents.father.dateOfBirth` | `Date` | Ngày sinh cha |
| `parents.father.occupation` | `String` | Nghề nghiệp cha |
| `parents.father.workplace` | `String` | Nơi làm việc cha |
| `parents.father.phone` | `String` | Số điện thoại cha |
| `parents.mother.name` | `String` | Họ tên mẹ |
| `parents.mother.dateOfBirth` | `Date` | Ngày sinh mẹ |
| `parents.mother.occupation` | `String` | Nghề nghiệp mẹ |
| `parents.mother.workplace` | `String` | Nơi làm việc mẹ |
| `parents.mother.phone` | `String` | Số điện thoại mẹ |
| `parents.businessInfo.hasBusiness` | `Boolean` | Cha mẹ có kinh doanh không |
| `parents.businessInfo.transactionStatementsAvailable` | `Boolean` | Có sao kê tài khoản không |
| `parents.sponsor.relation` | `String` | Quan hệ người bảo lãnh (nếu không phải cha mẹ) |
| `parents.sponsor.personalInfo` | `String` | Thông tin người bảo lãnh khác |
| Trường | Kiểu dữ liệu | Mô tả |
| ----------------------------- | ------------ | ----------------------------------------------------------- |
| `studyPlan.targetSchool` | `String` | Dự định đăng ký trường |
| `studyPlan.desiredMajor` | `String` | Ngành học mong muốn |
| `studyPlan.reasonForKorea` | `String` | Lý do chọn Hàn Quốc |
| `studyPlan.expectedStartDate` | `Date` | Dự kiến nhập học |
| `studyPlan.travelHistory[]` | `Array` | Lịch sử đi nước ngoài (mỗi lần gồm `country`, `from`, `to`) |
| `studyPlan.relativesInKorea` | `String` | Có người thân đang sống/học ở HQ không (ghi rõ) |
| Trường | Kiểu dữ liệu | Mô tả |
| ----------------------------------- | ------------ | -------------------------- |
| `finance.sponsorName` | `String` | Người chứng minh tài chính |
| `finance.savingBookNumber` | `String` | Số sổ tiết kiệm |
| `finance.bankName` | `String` | Ngân hàng mở sổ |
| `finance.openDate` | `Date` | Ngày mở sổ tiết kiệm |
| `finance.currentBalance` | `Number` | Số dư hiện tại |
| `finance.hasOneOfBanks.agribank` | `Boolean` | Có tài khoản Agribank |
| `finance.hasOneOfBanks.mbbank` | `Boolean` | Có tài khoản MBBank |
| `finance.hasOneOfBanks.vietcombank` | `Boolean` | Có tài khoản Vietcombank |
