/**
 * 圖表與彈出視窗的邏輯。
 * 所有資料都來自 config.js 的 CHART_CONFIG，一般情況下不需要修改這個檔案。
 */
(function () {
  'use strict';

  const cfg = CHART_CONFIG;

  // ---------- 整理資料 ----------
  // 內圈：每個分類一塊，大小 = 底下錯誤碼的 value 加總
  const inner = cfg.categories.map(cat => ({
    ...cat,
    value: cat.codes.reduce((sum, c) => sum + c.value, 0)
  }));

  // 外圈：依分類順序攤平所有錯誤碼，並記住所屬分類
  const outer = cfg.categories.flatMap(cat =>
    cat.codes.map(code => ({ ...code, category: cat, color: code.color || cat.color }))
  );

  const codeById = new Map(outer.map(c => [c.id, c]));
  const categoryByName = new Map(cfg.categories.map(c => [c.name, c]));

  // 檢查重複的 id（新增錯誤碼時常見的錯誤）
  if (codeById.size !== outer.length) {
    console.warn('config.js 中有重複的錯誤碼 id，點擊時可能顯示錯誤的資料。');
  }

  // ---------- 頁面基本設定 ----------
  document.title = cfg.title;
  const centerImg = document.querySelector('.chart-center-image');
  if (cfg.centerImage) centerImg.src = cfg.centerImage;
  else centerImg.remove();

  // ---------- 彈出視窗 ----------
  const modal = document.getElementById('infoModal');
  const modalBody = document.getElementById('infoText');

  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

  function openModal(html) {
    modalBody.innerHTML = html;
    modal.classList.add('open');
    modalBody.parentElement.scrollTop = 0;
  }

  function closeModal() {
    modal.classList.remove('open');
  }

  modal.querySelector('.close-btn').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); }); // 點背景關閉
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // 視窗內的連結只綁一次（事件委派），不會因為重複開啟而累積監聽器
  modalBody.addEventListener('click', e => {
    const link = e.target.closest('[data-code], [data-category]');
    if (!link) return;
    e.preventDefault();
    if (link.dataset.code) showCode(link.dataset.code);
    else showCategory(categoryByName.get(link.dataset.category));
  });

  /** 內圈：分類說明 + 關聯錯誤碼清單（可點選） */
  function showCategory(cat) {
    const items = cat.codes.map(c => `
      <li>
        <a href="#" data-code="${esc(c.id)}" style="--accent:${esc(c.color || cat.color)}">
          <strong>${esc(c.id)}</strong>
          <span>${c.errors.map(esc).join('<br>')}</span>
        </a>
      </li>`).join('');

    openModal(`
      <h2 class="modal-title" style="--accent:${esc(cat.color)}">🔹 ${esc(cat.name)}</h2>
      ${cat.description ? `<p>${esc(cat.description)}</p>` : ''}
      <h3>🌟 關聯的錯誤碼</h3>
      <ul class="code-list">${items}</ul>`);
  }

  /** 外圈：單一錯誤碼的完整說明 */
  function showCode(id) {
    const c = codeById.get(id);
    if (!c) return openModal('❌ 沒有找到詳細資訊');

    openModal(`
      <a href="#" class="back-link" data-category="${esc(c.category.name)}">← ${esc(c.category.name)}</a>
      <h2 class="modal-title" style="--accent:${esc(c.color)}">🔎 ${esc(c.id)}</h2>
      <ul class="error-list">${c.errors.map(e => `<li>${esc(e)}</li>`).join('')}</ul>
      <dl class="detail">
        <dt>Explanation</dt><dd>${esc(c.explanation) || '—'}</dd>
        <dt>Action</dt><dd>${esc(c.action) || '—'}</dd>
      </dl>`);
  }

  // ---------- 圖表 ----------
  // Chart.js 的 doughnut：datasets[0] 在最外圈，datasets[1] 在內圈
  const OUTER = 0;
  const itemAt = (datasetIndex, index) => (datasetIndex === OUTER ? outer : inner)[index];

  new Chart(document.getElementById('myChart'), {
    type: 'doughnut',
    data: {
      datasets: [
        {
          label: '錯誤碼',
          data: outer.map(c => c.value),
          backgroundColor: outer.map(c => c.color),
          borderWidth: 2,
          hoverOffset: 5
        },
        {
          label: '分類',
          data: inner.map(c => c.value),
          backgroundColor: inner.map(c => c.color),
          borderWidth: 2,
          hoverOffset: 5
        }
      ]
    },
    options: {
      responsive: true,
      cutout: '50%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: items => {
              const it = itemAt(items[0].datasetIndex, items[0].dataIndex);
              return it.id || it.name;
            },
            label: item => {
              const it = itemAt(item.datasetIndex, item.dataIndex);
              return item.datasetIndex === OUTER ? it.errors : `${it.codes.length} 組錯誤碼`;
            }
          }
        },
        datalabels: {
          color: 'black',
          font: { size: 14, weight: 'bold' },
          formatter: (value, ctx) => {
            const it = itemAt(ctx.datasetIndex, ctx.dataIndex);
            return it.id || it.name;
          }
        }
      },
      onHover: (evt, elements) => {
        evt.native.target.style.cursor = elements.length ? 'pointer' : 'default';
      },
      onClick: (evt, elements) => {
        if (!elements.length) return;
        const { datasetIndex, index } = elements[0];
        if (datasetIndex === OUTER) showCode(outer[index].id);
        else showCategory(inner[index]);
      }
    },
    plugins: [ChartDataLabels]
  });
})();
