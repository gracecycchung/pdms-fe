# 側邊選單規格 (Menu Spec)

## 1. 目標

依下圖樣式實作應用程式的左側側邊選單。

![側邊選單設計圖](image.png)

> 設計圖僅作為**版面、配色與互動**的參考；選單項目內容一律以 `menu-item.model.ts` 的 `MENU_ITEMS` 為準，不以圖中文字為準。

## 2. 相關檔案

| 項目 | 路徑 |
|------|------|
| 選單元件 (selector: `app-menu`) | `PdmsWeb/src/app/components/menu/` (`menu.ts`、`menu.html`、`menu.css`、`menu.spec.ts`) |
| 選單資料模型 | `PdmsWeb/src/app/models/menu-item.model.ts` |
| 掛載位置 | `PdmsWeb/src/app/app.html` |
| 參考實作 | `C:\work\GracePortal\GraceWeb\src\app\layout\desktop\desktop-menu\` (`desktop-menu.ts`、`.html`、`.css`) |

## 3. 整合方式

- 在 `app.html` 以 `<app-menu>` 掛載選單，並移除 Angular 預設的 placeholder 內容。
- `app.ts` 的 `imports` 加入 `Menu` 元件；保留 `<router-outlet>` 作為右側主內容區。
- 版面為「左側選單 + 右側內容」：選單固定寬度、高度撐滿視窗；內容區自動填滿剩餘空間並可獨立捲動。
- 實作需遵循專案的 Angular 22 慣例（standalone、signal、`@if` / `@for`、語意化標籤等）。

## 4. 選單資料

- 沿用既有 `menu-item.model.ts` 的 `MenuItem`、`MenuChild`、`MENU_ITEMS`，不另建資料結構。
- 資料結構：
  - `MenuItem`：`key`、`icon`、`label`，以及 `route`（單層項目）或 `children`（子選單）二擇一。
  - `MenuChild`：`label`、`route`。
- 目前的選單項目：

| 項目 | 類型 | 子項目 / 路由 |
|------|------|---------------|
| 首頁 | 單層 | `/dashboard` |
| 基本資料設定 | 可展開 | 帳號設定管理 `/settings/accounts`、產品設定管理 `/settings/products`、佈署標的設定管理 `/settings/targets` |
| 程式碼建置佈署 | 可展開 | pipeline 建立管理 `/build-deploy/pipelines`、deployment 建立管理 `/build-deploy/deployments` |
| 關於 | 單層 | `/about` |

- 若新增選單項目，只需修改 `MENU_ITEMS`，元件不需異動。
- 所有路由已建立於 `app.routes.ts`（`PdmsWeb/src/app/app.routes.ts`），各頁面一律以 `component: XXX` 直接指定元件（不使用 `loadComponent` 延遲載入）；此規格僅負責選單 UI，不異動路由。
- 路由結構：預設 `''` 導向 `login` (見 `login-spec.md`)，登入後導向 `/dashboard`；`settings` 與 `build-deploy` 為父路徑，其空路徑分別導向 `accounts`、`pipelines`。
- `MENU_ITEMS` 中的 `route` 必須與 `app.routes.ts` 的完整路徑一致（含父路徑，例如 `/settings/accounts`）；子選單的啟用（高亮）狀態依目前網址是否符合該 `route` 判斷。

## 5. 畫面規格

### 5.1 整體

- 深藍色背景 (參考設計圖，約 `#0b3a63`)，文字為白色。
- 由上而下分為三區：品牌區 (header)、選單區 (nav)、使用者區 (footer)。
- 品牌區與使用者區以淺色細線與選單區分隔。

### 5.2 品牌區

- 左側為 Logo 圖示 (圓角方形底色 + 圖示)，右側為系統名稱 (粗體、較大字級)。
- 最右側為「收合 / 展開」按鈕：展開時顯示 `«` (`LucideChevronsLeft`)，收合時顯示 `»` (`LucideChevronsRight`)，並以 `title` 提示「收合選單 / 展開選單」。

### 5.3 選單區

- 每個項目由「左側圖示 + 文字」組成，圖示取自 `MenuItem.icon`，因屬動態資料，使用 `[lucideIcon]` 搭配 `LucideDynamicIcon`。
- 單層項目：整列為 `routerLink`，點擊導向 `route`。
- 可展開項目：
  - 右側顯示箭頭：收合為 `>` (`LucideChevronRight`)，展開為 `v` (`LucideChevronDown`)。
  - 點擊整列切換展開 / 收合；可同時展開多個項目。
  - 預設不展開，但目前路由所屬的父項目應自動展開。
  - 子項目向下顯示於父項目下方，背景色比主選單略深，文字不加粗，左側縮排對齊父項目文字。
- 目前路由對應的項目 (`routerLinkActive`)：
  - 子項目：以藍色圓角膠囊 (約 `#1a73e8`) 作為底色，白色文字。
  - 單層項目：以相同的高亮底色表示。
- Hover 狀態：背景色略為變亮。
- 父項目文字為粗體，單層項目 (首頁、關於) 為一般字重。

### 5.4 使用者區

- 左側顯示使用者頭像 (emoji) 與問候語，例如「您好! 鐘雅君」；使用者名稱暫以靜態文字代替，待登入功能完成後改為動態資料。
- 右側為登出按鈕 (`LucideLogOut`)，`title` 為「登出」；登出邏輯暫為空實作 (placeholder)。
- 下方為語系切換按鈕「繁中 / EN」：目前語系以實心藍底白字標示，另一個為外框樣式；僅切換狀態 (signal)，暫不實作多語系內容。

### 5.5 收合狀態

- 收合時僅顯示圖示欄 (窄版)，隱藏文字、箭頭、子選單、問候語與語系切換。
- 圖示項目以 `title` 顯示項目名稱 tooltip。
- 在收合狀態下點擊可展開項目，應先展開側邊欄，再展開該項目。
- 展開 / 收合需有平滑的寬度過渡動畫。

## 6. 元件實作要求

- 元件為 standalone，選擇器 `app-menu`，類別名稱 `Menu`。
- 狀態以 signal 管理：
  - `collapsed`：側邊欄是否收合。
  - `expandedKeys`：目前展開的項目 `key` 集合。
  - `language`：目前語系 (`'繁中' | 'EN'`)。
- 模板使用 `@if`、`@for`，`@for` 需指定 `track` (主選單用 `item.key`，子選單用 `child.route`)。
- 使用語意化標籤：`<aside>`、`<header>`、`<nav>`、`<ul>` / `<li>`、`<footer>`。
- 固定圖示 (Logo、箭頭、收合、登出) 直接使用 Lucide 屬性選擇器，例如 `<svg lucideChevronsLeft [size]="16"></svg>`。
- 圖示按鈕需設定 `title` tooltip。
- 不使用 `aria-*`、`role` 等螢幕閱讀器相關屬性。
- CSS class 使用小寫 kebab-case (如 `menu-brand`、`menu-link`)，長度單位使用 `px`，顏色直接寫字面值，不使用 `var(--xxx)`。
- 程式碼與 CSS 註解使用繁體中文；字串串接使用 `+`，不使用樣板字串。

## 7. 驗收標準

- [ ] `app.html` 以 `<app-menu>` 顯示側邊選單，畫面樣式與設計圖一致。
- [ ] 選單內容完全由 `MENU_ITEMS` 驅動。
- [ ] 可展開項目能正確展開 / 收合，箭頭方向隨之切換。
- [ ] 點擊子項目與單層項目可導向對應路由，並正確顯示高亮狀態。
- [ ] 側邊欄可收合 / 展開，收合時圖示具備 tooltip。
- [ ] 語系按鈕可切換高亮狀態；登出按鈕可點擊 (空實作)。
- [ ] `menu.spec.ts` 至少涵蓋：元件建立、選單項目渲染、子選單展開 / 收合、側邊欄收合切換。
- [ ] `ng build` 與 `ng test` 皆通過。