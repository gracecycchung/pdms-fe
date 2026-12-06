# 任務：讓 5 個子選單頁面顯示 Header 元件

## 背景
- 選單定義：`PdmsWeb/src/app/models/menu-item.model.ts` 的 `MENU_ITEMS`
- Header 元件：`PdmsWeb/src/app/components/header`（selector 見 `header.ts`，以 `title()` input 顯示頁面標題）

## 目標
為 `MENU_ITEMS` 中全部 5 個 child item 對應的頁面加入 Header 元件，標題與選單 `label` 一致：

| # | 父選單 | 子選單 label | route |
|---|--------|--------------|-------|
| 1 | 基本資料設定 | 帳號設定管理 | `/settings/accounts` |
| 2 | 基本資料設定 | 產品設定管理 | `/settings/products` |
| 3 | 基本資料設定 | 佈署標的設定管理 | `/settings/targets` |
| 4 | 程式碼建置佈署 | pipeline 建立管理 | `/build-deploy/pipelines` |
| 5 | 程式碼建置佈署 | deployment 建立管理 | `/build-deploy/deployments` |

## 要求
- 在各頁面元件 `imports` 引入 Header，並於模板最上方使用，`title` 傳入對應 label。
- 不修改 `MENU_ITEMS` 既有結構，除非必要。
- 遵循專案規範：Angular 22 standalone、signal/input()、新版控制流程、語義化 HTML、註解使用繁體中文。

## 驗收
- 5 個路由頁面皆顯示 Header，標題正確。
- 建置（`ng build`）與既有測試通過。