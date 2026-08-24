// Google Apps Script endpoint for ARTWEAR DZ.
// 1) Create a Google Sheet.
// 2) Extensions > Apps Script.
// 3) Paste this file.
// 4) Set SHEET_NAME to your orders sheet.
// 5) Deploy > New deployment > Web app.
// 6) Execute as you; access: anyone.
// 7) Put the Web App URL in js/config.js.

const SHEET_NAME = "Orders";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error("Sheet 'Orders' not found");

    const items = (data.items || []).map(i =>
      `${i.name} | Taille: ${i.size} | Qté: ${i.quantity}`
    ).join("\n");

    sheet.appendRow([
      new Date(),
      data.orderId || "",
      data.customer?.name || "",
      data.customer?.phone || "",
      data.customer?.wilaya || "",
      data.customer?.commune || "",
      data.customer?.address || "",
      items,
      data.subtotal || 0,
      data.shipping || 0,
      data.total || 0,
      data.paymentMethod || "",
      data.status || "Nouveau"
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ok:true, orderId:data.orderId}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ok:false, error:String(err)}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
