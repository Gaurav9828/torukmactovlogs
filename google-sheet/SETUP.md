# Connect the website to your Google Sheet (about 5 minutes)

Every application from the website lands as a new row in a Google Sheet in your Drive.
You mark riders as **Confirmed** once they pay the ₹2,500 advance, and the website shows
live **confirmed / available slots** from that sheet.

You can download the sheet as Excel any time: **File › Download › Microsoft Excel (.xlsx)**.

## 1. Create the sheet
1. Go to **sheets.new** (signed in to the Google account that should own the data).
2. Name it, e.g. **Toruk Macto · Solukhumbu Applications**.

## 2. Add the script
1. In the sheet: **Extensions › Apps Script**.
2. Delete everything in the editor and paste the whole of `google-sheet/Code.gs`.
3. Click **Save** (disk icon).

## 3. Run setup once
1. In the toolbar's function dropdown pick **setup**, then press **Run**.
2. Google asks for permission: **Review permissions** › choose your account ›
   **Advanced** › **Go to (project name)** › **Allow**.
   (Google shows this for every personal script; it only gives the script access to this sheet.)
3. Back in the sheet you now have two tabs:
   - **Applications**: one row per rider, with a **Status** dropdown.
   - **Settings**: put your total number of rider slots in **B1** (it starts at 15).

## 4. Publish it for the website
1. In Apps Script: **Deploy › New deployment**.
2. Click the gear next to "Select type" › **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**.
4. **Deploy**, then copy the **Web app URL** (it ends in `/exec`).
5. Send that URL to Claude, or paste it into `src/config.js` as `SHEET_API_URL`.

"Anyone" only lets people use the two things the script allows: add an application, and
read the slot *counts*. Nobody can see names, phone numbers or any other row from the website.

## Day-to-day
| You do this in the sheet | The website shows |
|---|---|
| New application arrives | Row with Status **Pending** |
| Rider pays the advance → set Status to **Confirmed** | Confirmed slots go up, available slots go down |
| All slots confirmed | New applications are saved as **Waitlist**, the site says the expedition is full |
| Change **Settings › B1** | New total slots |

Slot counts on the website refresh each time someone opens the page.

## If you edit the script later
Use **Deploy › Manage deployments › (pencil) › Version: New version › Deploy**,
so the website URL stays the same.
