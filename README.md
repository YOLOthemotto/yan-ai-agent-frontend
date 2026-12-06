# Yan AI Learning Coach Frontend

阶段一使用 React + TypeScript + Vite 实现最小 AI 学习对话闭环。

## 运行

先启动后端 `http://127.0.0.1:8124`，再运行：

```bash
npm install
npm run dev
```

Vite 会把 `/api` 代理到 FastAPI。浏览器只访问前端源站，不直接读取模型 API Key。

## 阶段一能力

- 调用 `POST /api/v1/responses`
- 临时多轮消息上下文
- Enter 发送，Shift + Enter 换行
- 禁止重复提交
- 加载、空状态、错误提示、重试和返回编辑
- 手机与桌面响应式布局
- 模型请求 ID 可见，方便与后端日志对应

## 环境变量

复制 `.env.example` 为 `.env.local`：

```dotenv
VITE_API_BASE_URL=/api
```

仅使用以 `VITE_` 开头的非敏感变量。不要把模型 API Key 放入前端环境变量。

## 检查命令

```bash
npm run lint
npm test
npm run build
```
