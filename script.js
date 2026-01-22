const dateInput = document.getElementById("training-date");
const cells = document.querySelectorAll("[contenteditable]");

// 今日を初期表示
const today = new Date().toISOString().split("T")[0];
dateInput.value = today;
loadData(today);

// 日付変更時
dateInput.addEventListener("change", () => {
  loadData(dateInput.value);
});

// 編集時に自動保存
cells.forEach(cell => {
  cell.addEventListener("input", () => {
    saveData(dateInput.value);
  });
});

function saveData(date) {
  const data = {};
  cells.forEach(cell => {
    data[cell.dataset.key] = cell.innerText;
  });
  localStorage.setItem("tennis-" + date, JSON.stringify(data));
}

function loadData(date) {
  const data = JSON.parse(localStorage.getItem("tennis-" + date));
  cells.forEach(cell => {
    cell.innerText = data?.[cell.dataset.key] || "";
  });
}
const dateInput = document.getElementById("training-date");
const fields = document.querySelectorAll("textarea");

// 今日をセット
const today = new Date().toISOString().split("T")[0];
dateInput.value = today;
loadData(today);

// 日付変更
dateInput.addEventListener("change", () => {
  loadData(dateInput.value);
});

// 入力時に保存
fields.forEach(field => {
  field.addEventListener("input", () => {
    saveData(dateInput.value);
  });
});

function saveData(date) {
  const data = {};
  fields.forEach(field => {
    data[field.dataset.key] = field.value;
  });
  localStorage.setItem("tennis-" + date, JSON.stringify(data));
}

function loadData(date) {
  const data = JSON.parse(localStorage.getItem("tennis-" + date)) || {};
  fields.forEach(field => {
    field.value = data[field.dataset.key] || "";
  });
}
const dateInput = document.getElementById("date");
const areas = document.querySelectorAll("textarea");

// 今日を初期表示
const today = new Date().toISOString().split("T")[0];
dateInput.value = today;
load(today);

// 日付変更
dateInput.addEventListener("change", () => load(dateInput.value));

// 入力したら即保存
areas.forEach(a => {
  a.addEventListener("input", () => save(dateInput.value));
});

function save(date) {
  const data = {};
  areas.forEach(a => data[a.dataset.key] = a.value);
  localStorage.setItem("tennis-" + date, JSON.stringify(data));
}

function load(date) {
  const data = JSON.parse(localStorage.getItem("tennis-" + date)) || {};
  areas.forEach(a => a.value = data[a.dataset.key] || "");
}