# Hallo Nabo

A small neighbourhood app for one building: a notice board, swap and sell listings,
personal messages and a "My posts" page. React + Vite. Data is kept in the browser
(localStorage) for now, so this is a click-through demo with three test accounts.

## Run it

```bash
npm install
npm run dev
```

## Where things live

- `src/useStore.js`  all data and actions (replace with a real backend later)
- `src/data.js`      test users and sample posts and messages
- `src/components/`  Card, Feed, Compose, Messages (People, Inbox, Chat), Nav
- `src/styles.css`   the whole look: teal and cream, taped notes, handwritten titles

## Next steps

Real sign-in with address verification, a shared database so neighbours see each
other's posts, push notifications for messages.
