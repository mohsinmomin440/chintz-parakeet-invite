# Devanshi & Sumit · Roka & Engagement Invite

A one-page digital invitation for the Roka & Ring Ceremony of Devanshi and Sumit, 24th January 2027 at The Leela, Gandhinagar.

Built with React, Vite and Tailwind CSS. It has a tap-to-open cover, hand-painted chintz artwork, a live countdown, background music, floating butterflies, directions to the venue and tap-to-call RSVP numbers.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Change the content

All text, the date, venue, hashtag, contact numbers and asset paths are in `src/data/eventData.js`.

- Countdown target: `EVENT_TARGET_ISO`
- Venue and map link: `VENUE_NAME`, `MAPS_URL`
- Invitation lines: `INVITE_ITEMS`
- Event, closing and RSVP blocks: `CELEBRATION_STRIPS`

Images and music are in `public/assets/`. Background music: "Aaoge Jab Tum" sitar cover by Rishab Rikhiram Sharma, supplied by the client and credited in the page footer. Link-preview text and image are in `index.html`.

## Deploy

Live at https://devanshi-sumit.vercel.app. The repository is connected to Vercel: every push to `main` deploys to production.
