// 簡單油耗紀錄 web app
// 資料存在瀏覽器 localStorage [web:21][web:24][web:27][web:30]

const STORAGE_KEY = 'fuelRecords';
let records = [];

function loadRecordsFromStorage() {
  const data = localStorage.getItem(STORAGE_KEY);
  records = data ? JSON.parse(data) : [];
}

function saveRecordsToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function renderTable() {
  const tbody = document.getElementById('records-body');
  tbody.innerHTML = '';

  records.forEach((r) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.date}</td>
      <td>${r.odometer}</td>
      <td>${r.distance}</td>
      <td>${r.liters.toFixed(2)}</td>
      <td>${r.pricePerL.toFixed(2)}</td>
      <td>${r.lPer100.toFixed(2)}</td>
      <td>${r.kmPerL.toFixed(2)}</td>
      <td>${r.cost.toFixed(2)}</td>
    `;
    tbody.appendChild(tr);
  });
}

function updateSummary() {
  const summaryEl = document.getElementById('summary');

  if (records.length === 0) {
    summaryEl.textContent = '暫時未有紀錄';
    return;
  }

  const totalDistance = records.reduce((sum, r) => sum + r.distance, 0);
  const totalLiters = records.reduce((sum, r) => sum + r.liters, 0);
  const totalCost = records.reduce((sum, r) => sum + r.cost, 0);

  const avgLPer100 = totalDistance > 0 ? (totalLiters / totalDistance * 100) : 0;
  const avgKmPerL = totalLiters > 0 ? (totalDistance / totalLiters) : 0;
  const avgPricePerL = totalLiters > 0 ? (totalCost / totalLiters) : 0;

  summaryEl.textContent =
    `總行程：約 ${totalDistance.toFixed(0)} km，平均油耗約 ${avgLPer100.toFixed(2)} L/100km，` +
    `${avgKmPerL.toFixed(2)} km/L，平均油價約 ${avgPricePerL.toFixed(2)} HKD/L`;
}

// 初始化
function init() {
  loadRecordsFromStorage();
  renderTable();
  updateSummary();

  const form = document.getElementById('fuel-form');
  const clearBtn = document.getElementById('clear-all');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const date = document.getElementById('date').value;
    const odometer = Number(document.getElementById('odometer').value);
    const liters = Number(document.getElementById('liters').value);
    const cost = Number(document.getElementById('cost').value);

    if (!date || odometer <= 0 || liters <= 0 || cost <= 0) {
      alert('請檢查輸入數值');
      return;
    }

    let distance = 0;
    if (records.length > 0) {
      const lastOdometer = records[records.length - 1].odometer;
      distance = odometer - lastOdometer;
      if (distance <= 0) {
        alert('當前里數要大過之前一筆紀錄嘅里數');
        return;
      }
    }

    const pricePerL = cost / liters;
    const lPer100 = distance > 0 ? (liters / distance * 100) : 0;
    const kmPerL = liters > 0 ? (distance / liters) : 0;

    records.push({
      date,
      odometer,
      distance,
      liters,
      cost,
      pricePerL,
      lPer100,
      kmPerL
    });

    saveRecordsToStorage();
    renderTable();
    updateSummary();
    form.reset();
  });

  clearBtn.addEventListener('click', () => {
    if (confirm('確定要清除所有紀錄？')) {
      records = [];
      saveRecordsToStorage();
      renderTable();
      updateSummary();
    }
  });
}

// DOM load 完再 init
document.addEventListener('DOMContentLoaded', init);
