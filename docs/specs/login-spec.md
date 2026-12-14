# 登入畫面規格 (Login Spec)

## 1. 目標

依設計圖實作系統登入畫面：外層為淺色 backdrop，中央為帶有背景圖的登入區塊 (`login-content`，為 `Login` 頁內的一個區塊，非獨立元件)，右側為登入卡片。

![登入畫面設計圖](pdms-login.png)

> 設計圖僅作為**版面、比例與配色**的參考；圖中的插圖 (筆電、雲端、伺服器、齒輪等) 已包含在背景圖中，不需另行繪製。

## 2. 相關檔案

| 項目 | 路徑 |
|------|------|
| 設計圖 | `docs/specs/pdms-login.png` (1142 × 717) |
| 背景圖 | `PdmsWeb/public/images/login-background.png` (1672 × 941，約 16:9，圖中不含文字) |
| 登入頁 (含 backdrop 與登入畫面，路由 `/login`) | `PdmsWeb/src/app/pages/login/` (`login.ts`、`login.html`、`login.css`、`login.spec.ts`) |
| 路由 | `PdmsWeb/src/app/app.routes.ts` (已有 `login` 路由；**預設路由 `''` 需改為導向 `login`**) |

## 3. 整合方式

- 登入畫面**直接做在 `Login` 頁面**，取代目前的 `<app-under-dev>` 暫代內容；`Login` 的 `imports` 移除 `UnderDev`，改為加入所需的 Lucide 圖示。
- **不另建 `login-content` 元件**：`login-content` 僅為 `login.html` 內的區塊 (`<section class="login-content">`)，樣式寫在 `login.css`。
- **預設路由改為登入頁**：`app.routes.ts` 的 `{ path: '', pathMatch: 'full', redirectTo: 'dashboard' }` 改為 `redirectTo: 'login'`，開啟系統根網址 (`/`) 時先進入登入頁；其餘路由不變。
- 登入頁不顯示側邊選單；`app.ts` 已依網址 `/login` 隱藏 `<app-menu>`，維持現狀，不需修改。
- 實作遵循專案的 Angular 22 慣例 (standalone、signal、`@if`、語意化標籤等)。

## 4. 畫面規格

### 4.1 Backdrop (登入頁)

- 填滿整個視窗 (`min-height: 100vh`)，背景為淺灰色系 (約 `#f3f4f6`)。
- `login-content` 於水平、垂直方向置中。
- 設計圖左上的「Backdrop」文字僅為標註，**不需顯示**。

### 4.2 login-content 區塊尺寸與背景

- 固定尺寸 **1024px × 576px** (16:9，約為設計圖 910 × 512 放大 1.125 倍)，以 `width` / `height` 直接寫死；**不做響應式**，不隨視窗大小縮放。
- 背景圖使用 `/images/login-background.png`，設定 `background-size: cover`、`background-position: center`、`background-repeat: no-repeat`。
- 背景圖區塊使用圓角 `16px` (`border-radius: 16px`)，並設定 `overflow: hidden` 讓背景圖與內部元素不超出圓角；不加外框；可加輕微陰影 (如 `0 8px 32px rgba(11, 58, 99, 0.15)`)。
- 內部分為左右兩區：左側品牌區、右側登入卡片。

### 4.3 左側品牌區

背景圖不含文字，品牌文字須以 HTML 呈現，疊放於背景圖左上方 (以 `position: absolute` 定位，`left: 70px`、`top: 60px`)。

- 左側為產品 Logo (立方體圖示，`LucideBox`，白色，約 `48px`)。
- 右側為兩行標題：
  - 英文「Product Deploy Management System」，粗體、白色、約 `28px`，換行為「Product Deploy / Management System」兩行。
  - 其下為中文「產品佈署管理系統」，白色、約 `18px`，字距略寬，左側帶一條藍色細直線 (約 `3px`、`#4aa3ff`)。
- 文字不得遮蓋背景圖中的筆電插圖。

### 4.4 右側登入卡片

- 位置與尺寸：以 `position: absolute` 定位於 login-content 右側，`right: 45px`、`top: 40px`，固定寬 `432px`、高 `494px`。
- 白色背景、圓角 `20px`、柔和陰影 (如 `0 12px 40px rgba(37, 99, 235, 0.2)`)，內距約 `36px`。
- 由上而下依序為：

| 區塊 | 內容 | 樣式 |
|------|------|------|
| 品牌標題 | Logo (`LucideBox`，藍色 `#1a56db`) + 「Product Deploy Management System」兩行 + 「產品佈署管理系統」 | 英文深藍粗體約 `18px`，中文灰色約 `13px`，水平置中 |
| 標題 | `Login` | 約 `26px`、粗體、深藍黑色 (`#0b1b3f`) |
| 副標題 | `Log in to manage product deployments.` | 約 `13px`、灰色 (`#6b7280`) |
| 帳號欄位 | 左側 `LucideUser` 圖示，placeholder `Username` | 見 4.5 |
| 密碼欄位 | 左側 `LucideLock` 圖示，placeholder `Password`，右側顯示 / 隱藏密碼按鈕 | 見 4.5 |
| 輔助列 | 左側 `Remember me` 核取方塊；**不顯示** `Forgot password?` 連結 | 約 `13px` |
| 登入按鈕 | `Log In`，滿版寬度 | 見 4.6 |

### 4.5 輸入欄位

- 高度 `40px`、圓角 `10px`、`1px` 淺灰框 (`#d1d5db`)、背景為極淺灰 (`#f9fafb`)；欄位間距約 `12px`。
- 圖示置於欄位左側 (灰色 `#6b7280`，`18px`)，文字與圖示間保留適當間距。
- Focus 狀態：框線改為藍色 (`#1a56db`) 並加淡藍色外光暈 (如 `0 0 0 3px rgba(26, 86, 219, 0.15)`)。
- 密碼欄位右側為眼睛按鈕：預設為密碼隱藏，圖示為 `LucideEyeOff`、`title` 為「顯示密碼」；點擊後顯示明文，圖示改為 `LucideEye`、`title` 為「隱藏密碼」。按鈕為 `type="button"`。

### 4.6 登入按鈕

- 高度 `40px`、圓角 `10px`、文字白色粗體。
- 背景為藍色漸層 (如 `linear-gradient(90deg, #0b4fd1, #1a73e8)`)。
- Hover 略為變亮；按鈕始終可點擊，不設 disabled 狀態。
- 與「Remember me」列之間保留約 `24px` 間距。

## 5. 互動與行為

- **不使用 `<form>`**：輸入欄位與按鈕皆為獨立元素，不使用 `<form>`、`ngSubmit`、`type="submit"`；登入僅由 `Log In` 按鈕的 `(click)` 觸發。
- **只有點擊 `Log In` 按鈕才會執行登入**；在輸入框按 Enter 不觸發登入，輸入框不綁定任何登入相關的鍵盤事件。
- 點擊 `Log In` 後，**不論帳號、密碼是否填寫，一律直接導向** `/dashboard` (`Router.navigateByUrl('/dashboard')`)；本階段不做欄位驗證、不顯示錯誤訊息、不呼叫登入 API，待登入 API 完成後再於導頁前加入驗證。
- `Remember me`：僅記錄勾選狀態 (signal)，暫不持久化。
- 畫面**不顯示** `Forgot password?` (設計圖中的此連結不實作)。
- 所有文案使用設計圖上的英文原文，暫不做多語系。

## 6. 實作要求

- 沿用既有 `Login` 元件 (standalone，選擇器 `app-login`，類別名稱 `Login`)，狀態與方法皆寫在 `login.ts`。
- 狀態以 signal 管理：
  - `username`：帳號。
  - `password`：密碼。
  - `showPassword`：是否顯示密碼明文。
  - `rememberMe`：是否勾選記住我。
- 輸入欄位使用 signal 搭配 `(input)` 事件更新，不使用雙向綁定 (`[(ngModel)]`)。
- 事件方法：`togglePassword()`、`onLogin()` (導向 `/dashboard`，以 `inject(Router)` 取得路由器)。
- 模板使用 `@if` (切換密碼圖示)，不使用 `*ngIf` / `*ngFor`。
- 使用語意化標籤：`<section>` (backdrop 與 login-content，`app.html` 已有外層 `<main>`，不重複)、`<header>` (品牌標題)、`<label>`；不使用 `<form>`。
- 固定圖示 (Logo、User、Lock) 直接使用 Lucide 屬性選擇器，例如 `<svg lucideUser [size]="18"></svg>`；密碼眼睛圖示因為固定二擇一，同樣以 `@if` 搭配屬性選擇器，不使用 `[lucideIcon]`。
- 圖示按鈕需設定 `title` tooltip；不使用 `aria-*`、`role` 等螢幕閱讀器相關屬性，也不加視覺隱藏文字。
- 輸入欄位以 `<label>` 包覆並搭配 `placeholder` 呈現，`label` 內容以畫面可見方式表達。
- CSS class 使用小寫 kebab-case (如 `login-content`、`login-card`、`login-field`、`login-submit`)；長度單位一律使用 `px`；顏色直接寫字面值，不使用 `var(--xxx)`。
- 程式碼與 CSS 註解使用繁體中文；字串串接使用 `+`，不使用樣板字串。

## 7. 驗收標準

- [ ] 開啟根網址 `/` 會導向 `/login`。
- [ ] 瀏覽 `/login` 時不顯示側邊選單，畫面為淺灰色 backdrop，`login-content` 置中。
- [ ] 登入畫面直接做在 `Login` 頁面 (無 `app-login-content` 元件)；`login-content` 區塊固定尺寸 1024px × 576px (16:9)，背景圖為 `/images/login-background.png`，且為圓角。
- [ ] 左側品牌文字、右側登入卡片的位置與配色與設計圖一致，且不遮蓋背景插圖。
- [ ] 帳號與密碼欄位具備圖示、placeholder 與 focus 樣式。
- [ ] 密碼可顯示 / 隱藏，圖示與 `title` 隨之切換。
- [ ] `Log In` 按鈕 (`type="button"`) 始終可點擊；不論帳號、密碼是否填寫，點擊後皆直接導向 `/dashboard`。
- [ ] 在輸入框按 Enter 不會觸發登入，僅點擊 `Log In` 才會導向 `/dashboard`。
- [ ] 按下 `Log In` 後網址變為 `/dashboard`，並顯示側邊選單。
- [ ] `Remember me` 可勾選；畫面上不出現 `Forgot password?`。
- [ ] 更新 `login.spec.ts` (涵蓋元件建立、密碼顯示 / 隱藏、登入導頁)。
- [ ] `ng build` 與 `ng test` 皆通過。
