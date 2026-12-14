# 小店后台

- 登录页：`public/login.html`，提交到 `POST /api/login`，由 `src/server.js` 处理。
- 用户数据：`src/users.js`（演示用，真实环境是数据库）。
- 日志：`logs/server.log`
- 测试：`npm test`
- 启动：`npm start`，打开 http://localhost:3000/login.html
