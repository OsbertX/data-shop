# DATA SHOP

A responsive Ghana data-bundle storefront built with Next.js, TypeScript and React.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current status

- Responsive storefront homepage
- MTN, Telecel and AT network selector
- Demo bundle catalogue and selection state
- Recipient phone validation in the order preview
- Mock checkout only; no payment or bundle fulfilment integration

## Before launch

1. Replace the demo catalogue in `app/page.tsx` with verified supplier bundle names, prices and validity.
2. Add a server-side order API and persistent database.
3. Integrate an approved payment provider and verify payment callbacks server-side.
4. Integrate the authorised bundle fulfilment provider.
5. Add order tracking, support details, legal pages and production environment variables.

Do not collect real payments until payment and fulfilment integrations have been implemented and tested.