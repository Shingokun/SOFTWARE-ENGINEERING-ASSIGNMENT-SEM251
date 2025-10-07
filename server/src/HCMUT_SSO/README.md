# HCMUT_SSO - Temporary Authentication System

## 📁 Mô tả
Hệ thống xác thực tạm thời sử dụng file txt để simulate database. Phục vụ cho việc phát triển và test trước khi tích hợp database thực.

## 🗂️ Cấu trúc files

### users.txt
Chứa thông tin tài khoản người dùng
**Format**: `username|password|role|fullName|email|studentId`

### roles.txt  
Định nghĩa các role và quyền hạn
**Format**: `role|permissions|description`

## 👥 Tài khoản demo

### 🔑 Quy tắc đăng nhập:
- **Admin**: Sử dụng username thông thường
- **Tutor & Student**: **Phải sử dụng email** làm tên đăng nhập

### Admin (Username thông thường)
- `admin` / `admin123`
- `longadmin` / `password123`

### Tutor (Email required)
- `nguyenvana@hcmut.edu.vn` / `tutor123`
- `tranthib@hcmut.edu.vn` / `tutor456`
- `khoi.tutor@gmail.com` / `khoi123`
- `du.tutor@gmail.com` / `du123`

### Student (Email required)
- `nam.nguyen@hcmut.edu.vn` / `student123`
- `hoa.tran@hcmut.edu.vn` / `student456`
- `duc.le@hcmut.edu.vn` / `student789`
- `long.student@gmail.com` / `long123`
- `du.student@gmail.com` / `du456`

## 🔐 Roles & Permissions

### Admin
- **Permissions**: all
- **Mô tả**: Toàn quyền hệ thống

### Tutor
- **Permissions**: manage_students, view_reports, create_courses, manage_schedule
- **Mô tả**: Quản lý sinh viên và khóa học

### Student  
- **Permissions**: view_courses, register_courses, view_schedule, view_profile
- **Mô tả**: Xem và đăng ký khóa học

## 🛠️ API Usage

### Login
```javascript
POST /api/login
{
  "username": "long.student@gmail.com",  // Email cho student/tutor
  "password": "long123"
}
```

**Response**:
```javascript
{
  "success": true,
  "message": "Chào mừng Long Nguyễn! Đăng nhập thành công với quyền Sinh viên.",
  "user": {
    "username": "long.student@gmail.com",
    "fullName": "Long Nguyễn",
    "role": "student",
    "email": "long.student@gmail.com"
  },
  "token": "hcmut-student-1234567890",
  "permissions": ["view_courses", "register_courses", "view_schedule", "view_profile"]
}
```

**Error Response (Invalid email format)**:
```javascript
{
  "success": false,
  "message": "Sinh viên và gia sư phải sử dụng email để đăng nhập. Ví dụ: example@gmail.com hoặc example@hcmut.edu.vn"
}
```

### Get Users
```javascript
GET /api/users?role=student
```

## 📋 Todo
- [ ] Hash passwords thay vì plain text
- [ ] Implement JWT tokens
- [ ] Add session management
- [ ] Migrate to database (MongoDB/PostgreSQL)
- [ ] Add user registration
- [ ] Add password reset functionality