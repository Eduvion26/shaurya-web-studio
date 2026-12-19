/**
 * Shaurya Web Studio — Google Sheets backend
 * Setup: create a Google Sheet, add a tab named Services with columns:
 * name | description | price | active | icon
 * Add a tab named Enquiries with columns:
 * timestamp | name | email | type | budget | details | status
 * Deploy as Web App (execute as you; access: anyone) only after reviewing
 * the public fields. Keep this spreadsheet private.
 */
const SPREADSHEET_ID = "1egBaFLRMIlOPpLm08lD-xY2FPnm2lE3D0Y4Vn61gKZY";

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "public";
  if (action !== "public") return json_({ ok: false, error: "Unsupported action" });
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName("Services");
  if (!sheet || sheet.getLastRow() < 2) return json_({ services: [] });
  const rows = sheet.getDataRange().getValues();
  const headers = rows.shift().map(String);
  const services = rows.filter(r => r[0]).map(r => {
    const item = {};
    headers.forEach((h, i) => item[h] = r[i]);
    item.active = item.active === true || String(item.active).toLowerCase() === "true" || String(item.active) === "1";
    item.price = Number(item.price) || 0;
    return item;
  });
  return json_({ services: services });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (body.action !== "enquiry") return json_({ ok: false, error: "Unsupported action" });
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName("Enquiries");
    if (!sheet) throw new Error('Create an "Enquiries" sheet first.');
    const clean = v => String(v || "").trim().slice(0, 2000);
    sheet.appendRow([new Date(), clean(body.name), clean(body.email), clean(body.type), clean(body.budget), String(body.details || "").trim().slice(0, 1000), "New"]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  }
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from Apps Script editor to create the starter tabs and headers. */
function setupSheets() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let services = ss.getSheetByName("Services") || ss.insertSheet("Services");
  services.clear();
  services.appendRow(["name", "description", "price", "active", "icon"]);
  services.getRange(2, 1, 5, 5).setValues([
    ["Business Website", "Professional online presence for a business or local brand.", 1499, true, "▣"],
    ["Portfolio Website", "Showcase your work, skills and personal brand.", 799, true, "◈"],
    ["Educational Website", "Learning pages, resources and interactive experiences.", 1999, true, "▤"],
    ["Games & Coding Projects", "Interactive browser games and coding experiences.", 999, true, "⌘"],
    ["Custom Web Applications", "Custom tools and web experiences for your workflow.", 2999, true, "⌁"]
  ]);
  let enquiries = ss.getSheetByName("Enquiries") || ss.insertSheet("Enquiries");
  enquiries.clear();
  enquiries.appendRow(["timestamp", "name", "email", "type", "budget", "details", "status"]);
}