/*
 * Swastik Power website → Google Sheets lead collector
 *
 * 1. Replace SPREADSHEET_ID with the ID from the Google Sheet URL.
 * 2. In Google Sheets, open Extensions → Apps Script and paste this file.
 * 3. Deploy → New deployment → Web app.
 * 4. Execute as: Me. Who has access: Anyone.
 * 5. Copy the deployed URL ending in /exec into script.js on the website.
 */
const SPREADSHEET_ID = '1-2HpBWenInud1nLoolowLdtyyZK69I8_ItRRHdtacf4';
const SHEET_NAME = 'Website Leads';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    if (!data.name || !data.phone || !data.email || !data.city || data.legalConsent !== true) {
      return response_({ ok: false, error: 'Missing required fields or consent.' });
    }

    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error(`Create a sheet tab named "${SHEET_NAME}" first.`);

    sheet.appendRow([
      new Date(), data.name, data.phone, data.email, data.city,
      data.message || '', 'Yes', data.marketingConsent ? 'Yes' : 'No', 'Website'
    ]);
    return response_({ ok: true });
  } catch (error) {
    return response_({ ok: false, error: error.message });
  }
}

function response_(body) {
  return ContentService.createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}

function createLeadSheetHeaders() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME)
    || SpreadsheetApp.openById(SPREADSHEET_ID).insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Received at', 'Name', 'Phone', 'Email', 'City', 'Requirement', 'Legal consent', 'Marketing consent', 'Source']);
    sheet.setFrozenRows(1);
  }
}
