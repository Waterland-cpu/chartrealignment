# Nelson-chart

雙層甜甜圈圖：內圈是錯誤分類，外圈是錯誤碼。點內圈看該分類的所有錯誤碼，點外圈看單一錯誤碼的 Explanation / Action。

## 檔案

| 檔案 | 用途 | 需要改嗎 |
|---|---|---|
| `config.js` | 所有資料（分類、錯誤碼、顏色、說明） | ✅ 只改這個 |
| `app.js` | 圖表與彈出視窗邏輯 | 通常不用 |
| `index.html` / `style.css` | 版面與樣式 | 通常不用 |

## 新增一個錯誤碼

在對應分類的 `codes` 裡加一筆：

```js
{
  id: 'A30', value: 4,
  errors: ['A30: SOME_NEW_ERROR'],
  explanation: '原因說明',
  action: '處理方式'
},
```

內圈大小會自動重算，顏色自動沿用分類顏色。

## 新增一個分類

在 `categories` 裡加一個區塊：

```js
{
  name: 'power',
  color: '#4BC0C0',
  description: '電源相關錯誤。',
  codes: [ /* 錯誤碼 */ ]
},
```

## 換一台新儀器

1. 複製 `config.js`，例如存成 `config-newdevice.js`，改掉裡面的 `title`、`centerImage` 和 `categories`。
2. 複製 `index.html`（例如 `newdevice.html`），把 `<script src="config.js">` 改成新的檔名。
