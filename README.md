# Kalamus Coffee Shop — menu redesign (demo)

A redesigned digital menu for Kalamus Coffee Shop (Seaside Road, Qalamoun), built as a
proposal to replace the current hosted menu page.

## What's new compared to the current menu
1. **Welcome screen** in the café's own green, with a live "Open now / Closed" sign
   (Beirut time) and Call, WhatsApp and Directions buttons
2. **Arabic / English** switch for the whole page, including every dish
3. **Photo-first layout**: big photo cards for dishes, a tidy price list for drinks
4. **"Our picks"** swipeable row of featured dishes (set `featured: true` in the data)
5. **Order by WhatsApp**: build an order, pick dine-in (table number) or pick-up, add notes,
   and send it to the café, or show it full-screen to the waiter
6. **Visit us** section with a drawn map, address, hours and phone

It also loads about 30 times less data than the current menu (about 0.5 MB vs about 15 MB) and is a
normal web page that search engines can read.

## Editing
All content (dishes, prices, Arabic names, photos, phone, hours) is in `assets/menu-data.js`.
Photos are in `assets/img/`, logos in `assets/brand/`.

## Running it
Open `index.html` in a browser, or host the folder on any static host.
