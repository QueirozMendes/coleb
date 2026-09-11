const SHEET_NAME = 'Leads'
const GOOGLE_SHEETS_ENDPOINT = 'script.google.com/macros/s/AKfycbyUnA8FDNYpMeSwSSLy-PbqS7ATabYBgB8kcorXtpw0bGlAOeM-7_uEBU4FJzlGYbF0/exec'

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents)
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME) || SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME)

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Data', 'Nome completo', 'E-mail', 'WhatsApp', 'Cargo Ministerial', 'Igreja', 'Endereço'])
    }

    sheet.appendRow([
      new Date(),
      data.name || '',
      data.email || '',
      data.whatsapp || '',
      data.role || '',
      data.church || '',
      data.address || '',
    ])

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON)
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.message }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}

function doGet() {
  return ContentService
    .createTextOutput('COLEB Leads API ativa')
    .setMimeType(ContentService.MimeType.TEXT)
}