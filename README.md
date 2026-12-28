# Global Pilgrim Bank Admin Dashboard

This package expands the original `global_pilgrim_fullstack.zip` starter into a connected administration workspace.

## Included files

- `frontend/index.html` — cover page, login, all dashboard sections and forms
- `frontend/style.css` — responsive layout and mobile navigation styling
- `frontend/app.js` — dashboard navigation, form actions, search, exports and API connection
- `backend/server.js` — protected development API and JSON-file persistence
- `backend/.env.example` — private administrator configuration template

## Run in Termux

1. Install Node.js if needed:
   `pkg install nodejs-lts`
2. Change into the `backend` folder.
3. Copy `.env.example` to `.env` and edit it:
   `cp .env.example .env`
4. Set your own administrator username, a unique password of at least 14 characters, and a random session secret of at least 32 characters. Do not share these values.
5. Start the app:
   `npm start`
6. Open `http://127.0.0.1:3000` in your browser.

No additional npm packages are required. The server serves the frontend and API from the same origin. Do not open `frontend/index.html` directly as a file.

## Data storage

Development records are stored in `backend/data/gpb-data.json`. Back up this file before replacing the project. It contains customer and operational data; protect it and do not commit it to a public repository.

## Functions wired up

- Cover page and administrator sign-in / sign-out
- Overview counters and recent audit activity
- Create, search, edit and delete customer records
- Open account records and activate / suspend account status
- Record transfer, deposit, withdrawal, bill and payroll requests
- Review pending transaction requests as approved or rejected
- Business and merchant records
- Employee / beneficiary records and department creation
- Payroll request preparation (pending review only)
- Security audit log and CSV export
- Trade request records (no live orders)
- Integration provider catalogue records and status updates
- Bank / payment network directory records
- Customer support reply records
- Reports and CSV exports
- Organization and notification preferences

## Important boundaries

This is an administrative software starter, not a licensed bank or production core-banking system. It does not connect to NIBSS, CBN, SWIFT, Visa, Mastercard, BVN/NIN providers, a payment gateway, a broker, SMS, email or live market feeds. A transaction approval changes the status of an internal request only; it does not move money or create a real settlement. Trading entries are records only.

Before any real customer data or funds are handled, the system needs a production database, security review, role-based staff permissions, MFA, CSRF protection, encrypted backups, monitoring, provider contracts, verified API credentials and all applicable regulatory approvals. Do not store BVN, NIN, passwords, PINs, card data or API secrets in this JSON development store or browser storage.

The old starter accepted any non-empty login and subtracted the entered transfer amount from a shared in-memory balance. Those behaviors have been removed.
