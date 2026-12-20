# Silky Care Beauty Salon: React + Tailwind + MongoDB

## Structure
- `client/` React (Vite) + Tailwind CSS website
- `server/` Node + Express + MongoDB (Mongoose) API

## Chalane ke steps
1. MongoDB tayyar karein: local MongoDB install karein, ya free **MongoDB Atlas** cluster banakar connection string lein.
2. Dependencies:
   ```
   npm run install:all
   ```
3. `server/.env.example` ko `server/.env` naam se copy karein aur `MONGODB_URI` aur `ADMIN_KEY` bharein.
4. Services aur reviews database mein daalein (pehle `server/seed.js` mein asli services/rates edit kar lein):
   ```
   cd server && npm run seed
   ```
5. Development mein do terminal kholein:
   ```
   cd server && npm run dev      # http://localhost:5000
   cd client && npm run dev      # http://localhost:5173
   ```

## Production
```
npm run build      # client/dist banta hai
npm start          # Express site aur API dono serve karta hai
```
Render, Railway ya kisi VPS par deploy kar sakte hain. Environment variables: `MONGODB_URI`, `ADMIN_KEY`, `PORT`.

## Admin page
`/#/admin` kholein aur `ADMIN_KEY` daalein. Wahan bookings dekh sakte hain, status (pending / confirmed / cancelled) badal sakte hain, aur customers ke bheje reviews approve ya delete kar sakte hain.

## Booking kaise kaam karti hai
Form submit hote hi WhatsApp (+91 94153 39241) par pehle se likha message khulta hai, aur booking MongoDB mein bhi save hoti hai. Number badalna ho to `client/src/data.js` mein `PHONE` badlein.

## Photos
`client/public/images/` mein hain. Nayi photo daalein aur `client/src/data.js` ke `PHOTOS` mein add karein.
