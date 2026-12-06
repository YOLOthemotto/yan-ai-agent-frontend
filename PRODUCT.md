# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

面向正在学习 Java、Python、数据库和 AI 应用开发的个人开发者。用户当前需要一个清晰、可中断、可追踪输入过程的学习对话界面。

## Product Purpose

Yan AI Learning Coach 是个人 AI 学习教练。阶段一让用户通过 Web 界面向 FastAPI 后端发送消息，并获得真实模型回复，作为后续学习资料、复习、RAG 和 Agent 能力的基础闭环。

## Positioning

产品不追求通用聊天机器人的功能数量，而是围绕“学习理解”组织交互：清楚区分用户问题与教练回答、保留当前会话上下文，并为未来知识来源、学习计划和复习记录提供稳定入口。

## Operating Context

- Web 前端独立运行在 React + TypeScript + Vite 工程。
- 对话请求发送到后端 `POST /api/v1/responses`。
- 当前会话只使用浏览器内存，不做本地持久化或数据库持久化。
- 后端模型凭据只能保存在服务端，前端不读取或传递模型 API Key。

## Capabilities and Constraints

- 支持 system、user、assistant 角色组成的消息上下文。
- 阶段一实现消息展示、输入、提交、加载和可读错误状态。
- Enter 发送，Shift + Enter 换行。
- 请求进行中禁止重复提交。
- 暂不实现登录、注册、多用户、流式输出、RAG、知识库、会话列表、数据持久化、Agent 和工具调用。
- 这是学习项目，实现应保持结构简单并便于理解。

## Evidence on Hand

- 产品阶段规划：`/Users/yancenxin/PycharmProjects/yan-ai-agent-python/md/Yan AI Learning Coach Study Develop Plan.md`
- 后端接口：`POST /api/v1/responses`
- 没有已确认的视觉品牌资产、客户案例或用户研究数据，不得自行编造。

## Product Principles

1. 学习优先于炫技。
2. 让请求状态、错误和下一步始终清楚。
3. 交互保持低干扰、键盘友好和易恢复。
4. 保持阶段边界，不提前加入后续架构。
5. 前端只处理展示与请求，不持有模型密钥。

## Accessibility & Inclusion

- 提供明确的表单标签、键盘焦点和按钮状态。
- 错误不能只通过颜色传达。
- 支持移动端窄屏布局和系统减弱动态效果偏好。
