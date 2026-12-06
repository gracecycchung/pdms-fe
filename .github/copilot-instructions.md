本專案使用 Angular 22.2.1，請依照 Angular 17+ 的最新語法與慣例產生程式碼，並與現有專案風格保持一致。

1. 模板語法
- 使用 Angular 17+ 的新模板語法，例如 @if、@for、@switch、@while。
- 不要使用舊版的 *ngIf、*ngFor、*ngSwitch、*ngForOf、*ngWhile 等語法。
- 優先使用宣告式模板與現代控制流程，維持程式碼簡潔且符合 Angular 21 設計。

2. 狀態與資料流
- 使用適當的 Angular signal、input()、output() 與 computed 來處理狀態與資料更新。
- 若有元件輸入/輸出資料，請優先使用 Angular 17+ 的 Signals/Inputs/Outputs 方式實作。
- 需保持資料流清楚、型別明確，避免過度使用不必要的雙向綁定。

3. HTML 語意化
- 產生的 HTML 應使用語義化標籤，例如 `<header>`、`<main>`、`<nav>`、`<section>`、`<article>`、`<aside>`、`<footer>`。
- 不要只用大量 `<div>` 包覆內容，除非在實際版面需求下有必要。
- 元件結構需保持清楚，便於可讀性與 SEO。

4. 表格規範
- 若產生 `<table>`，欄位寬度請直接寫在 HTML 的 `<th style="width: ...">` 中。
- 例如：`<th style="width: 120px;">名稱</th>`
- 其他樣式請放在對應的 .css / .component.css 中設定，不要將欄寬配置放在 CSS 檔中硬編碼，而忽略 HTML。

5. 程式碼風格
- 優先使用 standalone component、型別化資料結構與清楚的 class / variable 命名。
- 字串串接一律使用 `+`，不要使用樣板字串（template literals）進行字串組合。
- 保持元件結構簡單、可維護，避免過度抽象化。
- 產生的程式碼應符合 Angular 22 的最新最佳實務。
- 介面中的小型圖示應優先使用語意清楚且風格一致的 Unicode emoji 或 Lucide icons；若使用圖示按鈕，請提供 tooltip（`title` 屬性），確保一般使用者可理解其用途。

6. Class 命名規範
- CSS class 一律使用小寫 kebab-case，單字之間以連字號（`-`）連接，例如 `header-left`、`header-title`、`user-profile`。
- 命名應描述元件或區塊的語意與用途，避免使用 `box`、`item1`、`left` 等缺乏上下文的名稱。
- 同一元件內的 class 命名應保持一致，避免混用 camelCase、PascalCase、底線或縮寫不明的名稱。

7. CSS 單位規範
- CSS 中的長度單位一律使用 `px`，不要使用 `rem`，以確保樣式數值明確且與現有專案風格一致。

8. CSS 顏色規範
- 如果規格書內對顏色無明確之規範, 請優先使用商業配色，確保整體風格一致
- CSS 儘量不要使用 `var(--xxx)` 變數，顏色與數值請直接寫成明確的字面值（例如 `color: #1a73e8;`），避免透過變數間接管理，以確保樣式清楚、易於直接閱讀。

9. 禁止事項
- 禁止產生舊版 Angular 模板語法（*ngIf、*ngFor 等）。
- 禁止將表格寬度設定集中放在 CSS，而不寫在 HTML 欄位中。
- 禁止使用不符合 Angular 22 的過時寫法。
- 禁止在 CSS 中使用 `rem` 作為單位。
- 禁止在 CSS 中濫用 `var(--xxx)` 變數，數值應直接寫明。
- 禁止產生僅供螢幕閱讀器使用的設計，詳見第 13 條。

10. Markdown 轉 HTML 規範
- Markdown 檔轉 HTML 時，標題、副標題與重點請適當使用鮮明的顏色以增加可讀性。
- 背景請保留白色或淺灰色。
- 轉檔時請保留原 `.md` 檔案。

11. 註解語言
- 程式碼註解與 CSS 註解請使用繁體中文（共通規則見 `.github/copilot-instructions.md`）。

12. Lucide 圖示使用規範
- 固定不變的圖示請直接在 HTML 使用對應的 Lucide 圖示屬性選擇器，例如 `<svg lucideMenu [size]="22"></svg>`。
- 不要預設將圖示名稱（如 `LucideMenu.icon`）存成元件 `.ts` 內的屬性再透過 `[lucideIcon]` 綁定使用。
- 僅當圖示來源為執行期動態資料（例如選單項目資料陣列中的 icon 欄位）時，才使用 `[lucideIcon]` 搭配 `LucideDynamicIcon`。

13. 不使用螢幕閱讀器設計
- 本專案不支援螢幕閱讀器（Screen Reader），請勿產生僅供螢幕閱讀器讀取的內容或屬性。
- 禁止使用 `aria-*` 屬性（例如 `aria-label`、`aria-labelledby`、`aria-hidden`、`aria-expanded`、`aria-pressed`）與 `role` 屬性。
- 禁止使用 `visually-hidden`、`sr-only` 等視覺隱藏的替代文字、替代表格或替代說明（例如圖表旁隱藏的 `<figcaption>`、`<table>`）。
- 圖表等視覺元素的資訊，請直接以畫面上可見的方式呈現（例如圖表內建的標籤、圖例）。
- 仍須使用語義化 HTML 標籤（見第 3 條），圖示按鈕以 `title` 提供 tooltip 即可。

14. PC 版版面規範
- 本專案以桌面瀏覽器為設計對象，介面請維持一致的 PC 版版面。
- 不要使用響應式 CSS，例如針對螢幕尺寸設定 `@media` 查詢、斷點或行動裝置專用版面。
