# NodeJS Session/Cookie Demo

## Chức năng
- Đăng ký, đăng nhập, đăng xuất với session/cookie (MongoDB)
- RESTful API dùng cho Postman, có swagger mô tả API

## Cấu hình
- Tạo file `.env`:
MONGODB_URI=mongodb://localhost:27017/sessionAuth
SESSION_SECRET=mySecret
PORT=3000
- Cài package:
`npm install`

## Chạy
- `node app.js`

## Test API (POSTMAN)
- POST /auth/register
- POST /auth/login
- POST /auth/logout
- GET /profile (phải đăng nhập)
- Xem tài liệu swagger: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)