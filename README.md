# Restaurant Menu Upgrade

A fast, mobile-first digital menu, built to replace the basic hosted menu page.

## Features
- Full-bleed hero with the restaurant name, tagline, hours and quick buttons (Call, WhatsApp, Directions, Instagram)
- Sticky category bar that highlights the section you're reading as you scroll
- Live search, plus dietary filters (Veg, Vegan, Gluten free, Spicy) that appear once dishes are tagged
- Dish cards with photo, description, price, badges (Popular, New, Spicy…) and a "Sold out" state
- Tap a dish to see the details, pick a quantity and add it to **My order**
- Order summary with kitchen notes. Guests can show it to the server or send it via WhatsApp
- Light and dark mode, accessible dialogs, no build step and no dependencies

## Editing the menu
All content is in **`assets/menu-data.js`**: restaurant info (name, currency, phone,
WhatsApp, address, hours, hero photo) and the list of categories and dishes.
The menu was copied from the restaurant's current public online menu (114 items).
Food photos and the logo load from the restaurant's existing image host.

## Running it
Open `index.html` in a browser, or host the folder on any static host
(GitHub Pages, Netlify, Vercel…).
