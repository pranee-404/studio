# FlashFeast  
**Surplus food, rescued in a flash.**

FlashFeast is a real-time web app that closes the last-mile food-waste gap: restaurants post tonight’s leftover meals in plain English; nearby users claim them for free and pick them up within minutes—no accounts, no fees, no landfill.

## How it works
1. **Restaurant** types “12 vegan burritos – gone by 9:30 pm” → Gemini extracts dishes, quantities, allergens, expiry and geotags the post.  
2. **Hungry users** see only what’s < 2 km away and still safe to eat; one tap claims it and shows a QR code.  
3. **Staff** scan the code at hand-off; the post auto-archives when the last portion is collected.

## Tech stack
- **Frontend**: Vite single-page app, Tailwind CSS, React  
- **Backend**: Firebase Hosting, Firestore, Cloud Functions, Authentication (anon → upgrade)  
- **AI**: Gemini API for free-text parsing, dietary-tag inference and CO₂-saved estimation  
- **Realtime**: onSnapshot geo-queries, push/SMS alerts, offline cache  
- **Extras**: Stripe “tip-the-kitchen”, QR generation, impact dashboard, multi-user staff roles
