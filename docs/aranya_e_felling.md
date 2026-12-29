# Aranya e-felling: add tree details

Script: [`automations/aranya_e_felling.spec.ts`](../automations/aranya_e_felling.spec.ts)

Adds tree entries, one after another, to an application on the Aranya eTimber
felling and transit portal.

## Background

Felling trees on private land in Karnataka needs permission under Section 8 of the Karnataka
Preservation of Trees Act, 1976. It is also a citizen service under SAKALA.

- The application (**Form-1**) is filed online, and the system identifies the responsible
  Tree Officer and sends it to them.
- The application indicates which supporting documents are required.
- The system provides for each tree's geo-coordinates, height and girth, and for
  recommendations at each stage until the application is disposed of.
- Applicants can track the status online.

### Who can apply and what happens

Applicants need ownership rights over the land and trees. The Tree Officer inspects the trees,
makes any enquiry needed, and may grant permission in full or in part, or refuse it.

Documents include:

- Tree ownership certificate from the Revenue Department
- Survey sketch of the land from the Department of Land Records
- Consent of any other owners with a share or right in the land or trees

The list may not be complete. Check the portal and the
[Karnataka Forest Department](https://aranya.gov.in/) for current requirements.

This script covers only **part** of that process: entering species, length and girth on an
application that already exists. It does not create Form-1, upload documents, enter
geo-coordinates or track status.

## Before you run

- [ ] **Measurements:** the script invents them (see [Values entered](#values-entered)).
      For a real application, change it to use measured values first.
- [ ] **Which application:** the script picks a fixed row in the list, not an application
      number. Check that the row is the one you mean.
- [ ] **Documents and geo-coordinates:** complete these on the portal as required.
- [ ] **Species:** every entry uses dropdown value `37`. Check which species that is.
- [ ] **Count:** `TREE_COUNT` matches the number of trees.
- [ ] **Existing entries:** the script does not check for them, so running it again adds more.
- [ ] **Browser:** run with `--project=chromium` only.

## What it does

1. Opens the applicant login page.
2. Signs in with `TIMBER_USERNAME` and `TIMBER_PASSWORD` from `.env`.
3. Opens **Menu**, then the **Add tree details for…** link.
4. Clicks the icon on one row of the results table (element ID `ctl04`, which in the usual
   ASP.NET numbering is the third data row).
5. Repeats `TREE_COUNT` times: selects the species, types length and girth, clicks
   **Add Tree Details**, and logs the values.
6. Clicks **Close**.

A 500 ms pause follows each browser action (`slowMo`), and the test timeout is turned off.

## Values entered

| Field | Value in the code |
|---|---|
| Species | dropdown value `37` |
| Length | random, 5.0 to 7.0, one decimal place |
| Girth | random whole number, 180 to 200 |

The code comment beside girth says 150 to 180. The code itself uses 180 to 200.
The script does not state units, so check the labels on the portal form.

## Settings

| Setting | Where | Default |
|---|---|---|
| Number of entries | `TREE_COUNT` at the top of the script | `10` |
| Delay between actions | `slowMo` in `test.use` | `500` ms |

## Output

- The terminal shows one line per entry: `Added tree 3/10: length=…, girth=…`.
  The line is printed after the click; the script does not confirm that the portal saved it.
  Check the entries on the portal afterwards.
- An HTML report is written to `playwright-report/`. Open it with `npx playwright show-report`.
  It can include the values typed into the form, **including your password**, so do not share it.

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| Fails at the username or password field with a value error | `.env` is missing or a variable is empty |
| Browser "Executable doesn't exist" | Run `npx playwright install chromium` |
| Stuck after **Login** | Wrong credentials, or the portal showed an unexpected page |
| Stuck at the row icon or a form field | The portal layout or row numbering differs. The timeout is off, so stop with `Ctrl+C` |
| Entries appear more than expected | Ran without `--project=chromium`, or ran more than once |

After any failure, check the portal for entries already added before running again.

## Known limitations

- Tree measurements are random, not read from any data source.
- The application row and species are hard-coded.
- No check that each entry was saved, and no protection against duplicates.
- The test is named `test`.
