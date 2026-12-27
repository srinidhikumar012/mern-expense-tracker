# Expense Tracker (MERN)
Helps students see where their money goes.

## Features
Add and delete expenses, filter by category, view the total, validation on client and server.

## Technologies and architecture
React (Vite) -> Express REST API -> Mongoose -> MongoDB.
`client/` holds the UI, `server/` holds models and routes.

## Run
Needs Node 20.6+ and MongoDB (local or Atlas).

    cd server && cp .env.example .env && npm install && npm start
    cd client && npm install && npm run dev

Open http://localhost:5173

## Screenshots
TODO: add your own.

## Testing
TODO: record what you actually ran and the result.
- [ ] Add a valid expense, refresh, it is still there
- [ ] Empty title or amount 0 is rejected
- [ ] Delete and category filter update the total
- [ ] Server stopped: an error is shown

## Known limitations
No login (everyone shares one list), no editing, no pagination.

## Code0 usage
TODO: 3–5 real activities. For each: what I asked, how it helped, what I verified, outcome.
