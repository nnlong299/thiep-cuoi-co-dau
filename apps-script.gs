/** @OnlyCurrentDoc */
// Dòng trên giới hạn quyền truy cập chỉ trong Google Sheet gắn với script này.
// Dán toàn bộ file này vào Google Apps Script (Extensions → Apps Script) của Google Sheet MỚI.
// Sheet sẽ tự có các cột: Thời gian | Họ tên | Tham dự

// Chặn "formula injection": chữ bắt đầu bằng = + - @ sẽ bị Sheet hiểu là công thức.
function safe(s, max) {
  s = String(s || "").slice(0, max);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function pick(value, allowed) {
  return allowed.indexOf(value) >= 0 ? value : "";
}

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Thời gian", "Họ tên", "Tham dự"]);
  }
  var p = e.parameter;
  sheet.appendRow([
    new Date(),
    safe(p.name, 80),
    pick(p.attending, ["Có", "Không"])
  ]);
  return ContentService.createTextOutput("ok");
}
