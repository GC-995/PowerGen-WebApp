# Swastik Power website

The quote form stores leads in a Google Sheet through Google Apps Script. No server or database host is required.

## Connect the quote form to Google Sheets

1. Create a Google Sheet named **Swastik Power Website Leads** and copy its ID from the URL (the long value between `/d/` and `/edit`).
2. In that Sheet choose **Extensions → Apps Script**. Replace the default code with `google-apps-script.gs` from this website package.
3. Set `SPREADSHEET_ID` in that file. Run `createLeadSheetHeaders` once and authorize it; this adds the correct headings.
4. Click **Deploy → New deployment → Web app**. Choose **Execute as: Me** and allow access for **Anyone**, then deploy. Copy the production URL that ends in `/exec`.
5. In `script.js`, replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with that `/exec` URL. (The delivered version is already configured with the current Swastik Power deployment URL.)
6. Upload the website to any static host (Netlify, Cloudflare Pages, Hostinger, etc.).

Every submitted quote will add a row with the timestamp, contact details, requirement and both consent choices. The form requires legal consent; marketing consent remains optional.

Do not use the Apps Script test URL ending in `/dev`; it only works for script editors. Google documents that Apps Script web apps use a `doPost(e)` function to receive POST data and are deployed from **Deploy → New deployment → Web app**. 
