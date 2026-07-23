## **設計概念重點**

- **分層清晰**：app.ts 負責應用啟動與共用 middleware，`routes` 負責路由組合，`controllers` 負責功能拆解，`services` 負責外部/共用邏輯，`database` 負責資料來源。
- **路由模組化**：各業務線獨立子路由，易於擴充與維護。
- **多資料來源**：同時使用 MySQL、MongoDB、Redis、Kafka，形成混合資料層架構。
- **中介軟體先行**：認證、語言、會話、CORS 等在路由前統一處理，讓後續模組專注於應用邏輯。
- **Swagger / 靜態文件**：在同一 Express 服務中提供 API 文件與前端可存取靜態檔案。

## **技術系統架構概念**

這個專案是一個典型的 Node.js + Express 分層後端系統，主要可分成以下技術層次：

1. **入口層**
    - app.ts
    - Express 應用初始化
    - 靜態資源與 Swagger UI
    - 全域 middleware 註冊
2. **基礎 middleware 層**
    - CORS
    - Session / Redis
    - i18n
    - Body parser
    - API key / Intra auth
    - 這部分負責請求前處理、驗證、國際化、跨域、會話管理
3. **路由層**
    - router.ts 聚合主路由
    - 模組化子路由：
        - /api
        - /link
        - /intra
        - /webhook
4. **控制器/模組層**
    - `src/controllers/*`
    - Route 轉發到具體控制器模組
    - 每個路由模組再拆成小功能模組，例如 tag, image, sso 等
5. **服務層**
    - `src/services/*`
    - 封裝外部系統與商業邏輯相關服務
    - 例如 `azureOpenai`, `googleWebRisk`, `sendMail`, `sso`
6. **資料層**
    - `src/database/*`
    - MySQL: AppDataSource / TypeORM
    - MongoDB: mongoConn / mongoose
    - Redis: session store
    - Kafka: producer
    - Entity / model 定義集中在 `database/entity`、`database/mongoModel`
7. **工具與共用層**
    - `src/utils/*`
    - logger、redis client、kafka client、時間工具
    - 可被 middleware、service、controller 共用