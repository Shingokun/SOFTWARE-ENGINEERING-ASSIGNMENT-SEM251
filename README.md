# Tutor Program - Separated Frontend & Backend

> **Dự án Software Engineering Assignment - Semester 251**  
> **Tác giả**: Long Nguyen, Du, Khoi Nguyen  
> **Mô tả**: Hệ thống quản lý gia sư được tách riêng frontend và backend

## 📋 Tổng quan

Dự án ban đầu là một ứng dụng fullstack Node.js với EJS templates. Đã được **tách riêng thành**:
- **Backend**: Pure API server (Node.js + Express)
- **Frontend**: Static HTML/CSS/JS với AJAX calls

## 🏗️ Kiến trúc hệ thống

```
SOFTWARE-ENGINEERING-ASSIGNMENT-SEM251/
├── client/                     # 🎨 Frontend (Port 3000)
│   ├── src/
│   │   ├── views/             # HTML pages
│   │   └── public/            # CSS, JS, assets
│   ├── package.json
│   └── README.md
│
├── server/                     # 🚀 Backend (Port 8080)
│   ├── src/
│   │   ├── controller/        # API logic
│   │   ├── routes/           # API endpoints
│   │   └── server.js         # Main server
│   ├── package.json
│   └── README.md
│
├── README.md                   # 📖 Hướng dẫn tổng quan (file này)
└── SEPARATION_GUIDE.md        # 📝 Chi tiết quá trình tách
```

## 🚀 Hướng dẫn cài đặt và chạy

### Bước 1: Cài đặt Dependencies

```bash
# Cài đặt cho Backend
cd server
npm install

# Cài đặt cho Frontend  
cd ../client
npm install
```

### Bước 2: Chạy Backend Server

```bash
# Terminal 1 - Chạy Backend
cd server
npm start
```

✅ **Backend chạy tại**: http://localhost:8080

### Bước 3: Chạy Frontend Server

```bash
# Terminal 2 - Chạy Frontend
cd client  
npm start
```

✅ **Frontend chạy tại**: http://localhost:3000 (hoặc port khác nếu 3000 bị chiếm)

### Bước 4: Truy cập ứng dụng

1. Mở trình duyệt tại URL frontend
2. Đăng nhập với tài khoản demo:
   - **Username**: `admin`
   - **Password**: `admin123`

## 🔄 Luồng hoạt động

```
User Browser → Frontend (HTML/JS) → API Calls → Backend (Express) → JSON Response
```

### Chi tiết luồng:

1. **Landing Page**: `index.html` → Welcome page
2. **Login Flow**: 
   - `login.html` → Form đăng nhập
   - JavaScript gửi POST `/api/login`
   - Backend xác thực → trả JSON response
   - Frontend redirect đến `home.html`
3. **Dashboard**: `home.html` → Navigation menu
4. **User Management**: `user.html` → Quản lý người dùng

## 🌐 API Endpoints

| Method | Endpoint | Mô tả | Request | Response |
|--------|----------|-------|---------|----------|
| POST | `/api/login` | Đăng nhập | `{username, password}` | `{success, user, token}` |
| GET | `/api/users` | Danh sách users | - | `{success, data, total}` |
| GET | `/api/health` | Health check | - | `{status, message}` |

## 📁 Cấu trúc chi tiết

### Frontend (`client/`)
```
src/
├── views/                  # HTML templates
│   ├── index.html         # Trang chủ
│   ├── login.html         # Đăng nhập  
│   ├── home.html          # Dashboard
│   └── user.html          # Quản lý user
└── public/                # Static assets
    ├── css/               # Stylesheets
    │   ├── login.css      # Login styles
    │   └── home.css       # Home styles
    └── js/                # JavaScript
        ├── login.js       # Login logic
        ├── home.js        # Home functionality
        └── user.js        # User management
```

### Backend (`server/`)
```
src/
├── controller/            # Business logic
│   └── apiController.js   # API handlers
├── routes/               # Route definitions
│   └── api.js            # API endpoints
└── server.js             # Express server setup
```

## 🛠️ Scripts có sẵn

### Backend Scripts
```bash
npm start          # Chạy server với nodemon
npm test           # Chạy tests (chưa implement)
```

### Frontend Scripts  
```bash
npm start          # Chạy live-server
npm run dev        # Development mode với watch
npm run build      # Build assets (nếu cần)
```

## ⚙️ Configuration

### Environment Variables (.env)
```bash
# Server
PORT=8080

# Database (khi có)
DB_CONNECTION_STRING=...

# JWT Secret (khi implement)
JWT_SECRET=...
```

### CORS Settings
Backend được cấu hình CORS cho:
- `http://localhost:3000`
- `http://127.0.0.1:3000`

## 🔐 Authentication

### Hiện tại (Demo):
- Username: `admin`
- Password: `admin123`
- Token: Simple demo token

### Sẽ implement:
- JWT tokens
- Password hashing
- Session management
- Role-based access

## 📦 Dependencies

### Backend
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables
- `@babel/*` - ES6+ transpilation
- `nodemon` - Development auto-reload

### Frontend
- `live-server` - Development server

## 🚧 Roadmap phát triển

### Phase 1: ✅ Completed
- [x] Tách riêng frontend/backend
- [x] API endpoints cơ bản
- [x] Authentication flow
- [x] Clean code structure

### Phase 2: 🔄 In Progress
- [ ] Database integration
- [ ] JWT authentication
- [ ] Input validation
- [ ] Error handling

### Phase 3: 📋 Planned
- [ ] User CRUD operations
- [ ] Course management
- [ ] Schedule system
- [ ] Reporting features

## 🐛 Troubleshooting

### Common Issues:

1. **Port already in use**:
   ```bash
   # Kill process on port
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   ```

2. **CORS errors**:
   - Đảm bảo backend đang chạy
   - Kiểm tra URL trong frontend JavaScript

3. **Module not found**:
   ```bash
   # Reinstall dependencies
   rm -rf node_modules package-lock.json
   npm install
   ```

## 📞 Support

- **Repository**: [SOFTWARE-ENGINEERING-ASSIGNMENT-SEM251](https://github.com/nguynkoi/SOFTWARE-ENGINEERING-ASSIGNMENT-SEM251)
- **Branch**: Long_branch
- **Issues**: Tạo issue trên GitHub repo

## 📄 License

ISC License - Long Nguyen, Du, Khoi Nguyen

---

**Happy Coding! 🎉**