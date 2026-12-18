水序學堂 v1.1 PWA｜王泰山畜牧場專屬教材

一、安裝與部署
1. 解壓縮 SHUIXU_ACADEMY_v1.1_PWA.zip。
2. 將 index.html、manifest.webmanifest、sw.js、icons/ 完整上傳 GitHub Pages 存放庫的根目錄（或同一子目錄）。不要只上傳 index.html。
3. 使用該存放庫的 HTTPS Pages 網址開啟。進入「安裝」視窗，可查看快取狀態。
4. iPhone/iPad：以 Safari 開啟 HTTPS 網址 → 分享 → 加入主畫面；若提示「打開為網頁 App」則開啟 → 加入。
5. Android：以 Chrome 開啟 HTTPS 網址，若瀏覽器提供安裝提示，點系統「安裝」再確認；也可由 Chrome 選單安裝／新增至主畫面。
6. 電腦：支援 PWA 的 Chrome/Edge 可使用瀏覽器安裝選單。
7. 看到「教材、圖頁與試算已完整快取」後，可關閉網路並嘗試由主畫面開啟，檢查不同課程、試算及練習。
8. 若僅在本機雙擊 index.html，不需網路即可閱讀，但 file:// 不提供一般 PWA 安裝與 Service Worker 快取。
9. 本系統為 PWA 網頁 App，非原生 APK 或 App Store 安裝包。

二、升級與學習紀錄
- 沿用 v1.0 的 localStorage 鍵，若使用相同裝置、瀏覽器、網站來源及儲存區，原閱讀、測驗及試算紀錄可保留。
- 不同手機、平板、電腦，以及 Safari/主畫面 App 之間可能各自使用獨立儲存區，沒有自動同步。
- 新版提供「檢查更新與離線資料」，新 Service Worker 完成下載後，可選擇「套用新版」。新版本會清除同一學堂舊快取，不會清除其他 GitHub Pages 應用或學習紀錄。
- 若系統清理網站資料、瀏覽器回收快取或私人瀏覽模式，離線資料及學習進度可能消失，需連網再次快取。
- 如尚未完整快取，保留網路直到顯示已完整快取，外部參考網址（例如法規網址）離線仍無法開啟。

三、圖示
- icon-192.png / icon-512.png：一般 PWA 安裝圖示
- icon-maskable-512.png：Android 自適應遮罩圖示
- apple-touch-icon.png（180x180）：iPhone / iPad 主畫面
- icon-16.png / icon-32.png / icon-48.png：瀏覽器及視窗圖示
- 採原創水滴與書本設計。

四、課程
原 22 堂核心講義、31 張原書圖頁、22 張流程示意、27 種試算（共 36 組）、46 題練習均保留。計算值僅供教學與初步規劃，非正式工程設計。

五、驗證範圍
已完成程式與模擬瀏覽器 API 檢核：Manifest、圖示尺寸、相對路徑、HTTP 資源讀取、Service Worker 安裝/快取/離線回應/更新/作用域隔離、安裝提示、iOS 教學及進度儲存鍵檢核。所有課程、試算資料碼與 v1.0 一致。
目前執行環境沒有可用的本機瀏覽器，因此尚未在真實 Chrome、Safari 或手機平板實際安裝/斷網驗證；正式部署後需實機確認。
