# Foodie – Food Delivery Website

A responsive React + Vite food delivery demo with restaurant browsing, categorized menus, food search, item customization, cart quantity controls, checkout, and simulated order tracking.

## Run in Visual Studio Code

1. Extract `Foodie-Food-Delivery-App.zip`.
2. Open the extracted **Foodie-Food-Delivery-App** folder in Visual Studio Code.
3. Open **Terminal → New Terminal**.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Notes

- This is a front-end demonstration. Restaurant/food data is local sample data.
- Checkout is simulated; it does not process real payments or submit orders to a server.
- Order progress is simulated in the browser, not live GPS tracking.
- Internet is required to load the Google Fonts and remote food photos. The app itself uses local React code.
