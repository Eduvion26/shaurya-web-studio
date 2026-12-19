# Shaurya Web Studio

A responsive static website with a Google Sheets / Apps Script backend starter.

## Files
- `index.html` — public website and enquiry form
- `google-apps-script/Code.gs` — Apps Script API for service catalogue and enquiries

## Google Sheets setup
1. Create a private Google Sheet.
2. Open Extensions → Apps Script and paste `google-apps-script/Code.gs`.
3. Replace `PASTE_YOUR_GOOGLE_SHEET_ID_HERE` with the spreadsheet ID from its URL.
4. Run `setupSheets()` once and approve the requested permissions.
5. Deploy → New deployment → Web app. Execute as your account. Choose access carefully; the public endpoint exposes only active catalogue fields and accepts enquiries. Do not share the spreadsheet itself.
6. Copy the deployed Web App URL into `CONFIG.apiUrl` in `index.html`.
7. Commit the updated file and redeploy the Vercel project.

## Editing the website from Sheets
Edit rows in the `Services` tab. Set `active` to TRUE/FALSE to show or hide a service and change `price` to update its starting price. The website fetches the catalogue when it loads.

## Important
- The starter website does not publish a personal phone number or email address.
- Add only a parent/guardian-managed business contact number with their permission.
- Keep the spreadsheet private. Never put private sheet IDs, credentials, or admin secrets in public client-side code.
- Orders are enquiries, not confirmed bookings or payments. Confirm scope, quote and terms separately.
