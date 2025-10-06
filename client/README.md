# Client - Frontend for Tutor Program

## Cấu trúc thư mục (theo pattern server)

```
client/
├── src/
│   ├── views/              # HTML templates (tương đương views trong server)
│   │   ├── index.html      # Trang chủ
│   │   ├── login.html      # Trang đăng nhập
│   │   ├── home.html       # Trang home sau đăng nhập
│   │   └── user.html       # Trang quản lý user
│   └── public/             # Static assets (tương đương public trong server)
│       ├── css/            # Stylesheets
│       │   ├── login.css   # Login page styles
│       │   └── home.css    # Home page styles
│       └── js/             # JavaScript files
│           ├── login.js    # Login functionality
│           ├── home.js     # Home page functionality
│           └── user.js     # User page functionality
├── package.json            # Dependencies và scripts
└── README.md              # Documentation
```

## Cách chạy

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm start

# Chạy với watch mode
npm run dev
```

## Scripts

- `npm start`: Chạy live-server trên port 3000
- `npm run dev`: Chạy với watch mode để auto-reload
- `npm run build`: Copy assets (nếu cần)

## API Integration

Frontend gọi API backend qua:
- Base URL: `http://localhost:8080`
- Login endpoint: `POST /api/login`
- User data: `GET /api/users`

## Navigation Flow

1. `index.html` → Welcome page với link đến login
2. `login.html` → Form đăng nhập, gọi API backend
3. `home.html` → Dashboard sau khi login thành công
4. `user.html` → Trang quản lý users

## Features

- ✅ Responsive design
- ✅ AJAX login với error handling
- ✅ Local storage cho session management
- ✅ Client-side routing
- ✅ Clean code structure tương tự server