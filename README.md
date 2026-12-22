# Baked by Nisha

Order site for Baked by Nisha in Deventer. React and Vite, no backend.

A customer picks products and flavours, fills in the form, and sends the finished order to Nisha through WhatsApp.

## Change the shop

Prices, flavours, opening day and contact details are all in `src/config.js`.

- `whatsapp`: international format, digits only. 06 12345678 becomes `31612345678`. Everyone who visits the site can see this number. While it is empty, customers copy their order into an Instagram DM.
- `opensOn`: ordering stays closed until this date.
- `kvk`, `btwId`, `email`: fill in after registration. They appear in the footer.

## Run it

```
npm install
npm run dev
npm test
npm run build
```

Ordering is always open in `npm run dev`, so you can test it.

## Deploy

Push to `main`. In the repository, set Settings > Pages > Source to "GitHub Actions" once.
