# Server - Backend API for Tutor Program

## Cấu trúc thư mục (Clean sau khi tách frontend)

```
server/
├── src/
│   ├── controller/         # API Controllers
│   │   └── apiController.js    # Xử lý logic API (login, users, etc.)
│   ├── routes/             # Route definitions
│   │   └── api.js              # API endpoints (/api/*)
│   └── server.js           # Main server file
├── .babelrc                # Babel configuration
├── .env                    # Environment variables
├── package.json            # Dependencies và scripts
└── README.md              # Documentation
```

## Những gì đã được xóa

### ❌ Files/Folders đã xóa:
- `src/views/` - EJS templates (moved to frontend)
- `src/public/` - Static CSS files (moved to frontend)
- `src/configs/viewEngine.js` - EJS configuration
- `src/controller/homeController.js` - Old EJS controller
- `src/controller/loginController.js` - Old EJS controller
- `src/routes/web.js` - Old web routes for EJS
- `src/service/` - Empty directory
- Dependencies: `ejs`, `body-parser`

### ✅ Files giữ lại:
- `src/controller/apiController.js` - API logic
- `src/routes/api.js` - RESTful API endpoints
- `src/server.js` - Clean server setup
- Dependencies: `express`, `cors`, `dotenv`, etc.

## API Endpoints

### Authentication
- `POST /api/login` - User login
  ```json
  Request: { "username": "admin", "password": "admin123" }
  Response: { "success": true, "user": {...}, "token": "..." }
  ```

### Users
- `GET /api/users` - Get user list
  ```json
  Response: { "success": true, "data": [...], "total": 3 }
  ```

### Health Check
- `GET /api/health` - Server status
  ```json
  Response: { "status": "ok", "message": "API is running" }
  ```

## Cách chạy

```bash
# Cài đặt dependencies
npm install

# Chạy server
npm start
```

Server sẽ chạy trên: http://localhost:8080

## Environment Variables

Tạo file `.env`:
```
PORT=8080
# Add database connection strings, JWT secrets, etc.
```

## CORS Configuration

Server được cấu hình CORS cho:
- `http://localhost:3000` (frontend dev server)
- `http://127.0.0.1:3000` (alternative)

## Phát triển tiếp

1. **Database**: Kết nối với MongoDB/PostgreSQL
2. **Authentication**: Implement JWT tokens
3. **Validation**: Add request validation middleware
4. **Logging**: Add proper logging system
5. **Testing**: Add unit tests cho API endpoints

## Dependencies

- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables
- `@babel/*` - ES6+ support
- `nodemon` - Development auto-reload