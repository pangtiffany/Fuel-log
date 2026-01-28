{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // \uc0\u31777 \u21934 \u27833 \u32791 \u32000 \u37636  web app\
// \uc0\u36039 \u26009 \u23384 \u22312 \u28687 \u35261 \u22120  localStorage [web:21][web:24][web:27][web:30]\
\
const STORAGE_KEY = 'fuelRecords';\
let records = [];\
\
function loadRecordsFromStorage() \{\
  const data = localStorage.getItem(STORAGE_KEY);\
  records = data ? JSON.parse(data) : [];\
\}\
\
function saveRecordsToStorage() \{\
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));\
\}\
\
function renderTable() \{\
  const tbody = document.getElementById('records-body');\
  tbody.innerHTML = '';\
\
  records.forEach((r) => \{\
    const tr = document.createElement('tr');\
    tr.innerHTML = `\
      <td>$\{r.date\}</td>\
      <td>$\{r.odometer\}</td>\
      <td>$\{r.distance\}</td>\
      <td>$\{r.liters.toFixed(2)\}</td>\
      <td>$\{r.pricePerL.toFixed(2)\}</td>\
      <td>$\{r.lPer100.toFixed(2)\}</td>\
      <td>$\{r.kmPerL.toFixed(2)\}</td>\
      <td>$\{r.cost.toFixed(2)\}</td>\
    `;\
    tbody.appendChild(tr);\
  \});\
\}\
\
function updateSummary() \{\
  const summaryEl = document.getElementById('summary');\
\
  if (records.length === 0) \{\
    summaryEl.textContent = '\uc0\u26283 \u26178 \u26410 \u26377 \u32000 \u37636 ';\
    return;\
  \}\
\
  const totalDistance = records.reduce((sum, r) => sum + r.distance, 0);\
  const totalLiters = records.reduce((sum, r) => sum + r.liters, 0);\
  const totalCost = records.reduce((sum, r) => sum + r.cost, 0);\
\
  const avgLPer100 = totalDistance > 0 ? (totalLiters / totalDistance * 100) : 0;\
  const avgKmPerL = totalLiters > 0 ? (totalDistance / totalLiters) : 0;\
  const avgPricePerL = totalLiters > 0 ? (totalCost / totalLiters) : 0;\
\
  summaryEl.textContent =\
    `\uc0\u32317 \u34892 \u31243 \u65306 \u32004  $\{totalDistance.toFixed(0)\} km\u65292 \u24179 \u22343 \u27833 \u32791 \u32004  $\{avgLPer100.toFixed(2)\} L/100km\u65292 ` +\
    `$\{avgKmPerL.toFixed(2)\} km/L\uc0\u65292 \u24179 \u22343 \u27833 \u20729 \u32004  $\{avgPricePerL.toFixed(2)\} HKD/L`;\
\}\
\
// \uc0\u21021 \u22987 \u21270 \
function init() \{\
  loadRecordsFromStorage();\
  renderTable();\
  updateSummary();\
\
  const form = document.getElementById('fuel-form');\
  const clearBtn = document.getElementById('clear-all');\
\
  form.addEventListener('submit', (e) => \{\
    e.preventDefault();\
\
    const date = document.getElementById('date').value;\
    const odometer = Number(document.getElementById('odometer').value);\
    const liters = Number(document.getElementById('liters').value);\
    const cost = Number(document.getElementById('cost').value);\
\
    if (!date || odometer <= 0 || liters <= 0 || cost <= 0) \{\
      alert('\uc0\u35531 \u27298 \u26597 \u36664 \u20837 \u25976 \u20540 ');\
      return;\
    \}\
\
    let distance = 0;\
    if (records.length > 0) \{\
      const lastOdometer = records[records.length - 1].odometer;\
      distance = odometer - lastOdometer;\
      if (distance <= 0) \{\
        alert('\uc0\u30070 \u21069 \u37324 \u25976 \u35201 \u22823 \u36942 \u20043 \u21069 \u19968 \u31558 \u32000 \u37636 \u22021 \u37324 \u25976 ');\
        return;\
      \}\
    \}\
\
    const pricePerL = cost / liters;\
    const lPer100 = distance > 0 ? (liters / distance * 100) : 0;\
    const kmPerL = liters > 0 ? (distance / liters) : 0;\
\
    records.push(\{\
      date,\
      odometer,\
      distance,\
      liters,\
      cost,\
      pricePerL,\
      lPer100,\
      kmPerL\
    \});\
\
    saveRecordsToStorage();\
    renderTable();\
    updateSummary();\
    form.reset();\
  \});\
\
  clearBtn.addEventListener('click', () => \{\
    if (confirm('\uc0\u30906 \u23450 \u35201 \u28165 \u38500 \u25152 \u26377 \u32000 \u37636 \u65311 ')) \{\
      records = [];\
      saveRecordsToStorage();\
      renderTable();\
      updateSummary();\
    \}\
  \});\
\}\
\
// DOM load \uc0\u23436 \u20877  init\
document.addEventListener('DOMContentLoaded', init);\
}