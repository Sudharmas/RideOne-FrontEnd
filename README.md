# RideOne - Full Stack Ride Aggregator

RideOne is a full-stack MERN (MongoDB, Express, React, Node.js) application designed to act as a central controller for the ride-booking domain. It provides a proof-of-concept for a service that can aggregate multiple platforms (like Uber, Ola, etc.) and also function as a standalone ride-booking app.

The backend is built with a Node.js/Express server using an MVC architecture, while the frontend is a modern, stateful React application using Vite and Mapbox.

---

## Backend Features

* **MVC Architecture:** Code is cleanly separated into Models, Views (Controllers), and Routes.
* **`WEBHOOK1` (External Booking Receiver):** An endpoint (`/api/v1/webhook/platform-booking`) that listens for bookings from external platforms. It updates the user's `rideBooked` status to block them from booking on other platforms.
* **`WEBHOOK2` (Quote Receiver):** An endpoint (`/api/v1/webhook/ride-quote`) that receives price quotes from external platforms.
* **Internal Pricing Engine:** Instantly calculates a price for our own "RideOne" platform based on vehicle type and route distance (fetched from Mapbox).
* **External API Integration:** Includes (non-functional) stubs to fetch quotes from external APIs like Uber, which then (hypothetically) send data to `WEBHOOK2`.
* **Full Ride Lifecycle:** Complete API logic for:
    * Requesting Quotes
    * Confirming a Booking
    * Cancelling a Ride (with penalties applied to a user's wallet)
    * Completing a Ride
* **Database Management:** Creates and manages all user, ride, and payment data in MongoDB.
* **Database Seeder:** Includes scripts to easily populate and destroy test data (`npm run seed`).

## Frontend Features

* **Modern React Stack:** Built with React, Vite, and `react-router-dom`.
* **Full Auth Flow:** Secure signup, login, and protected routes using a global `AppContext`.
* **State Management:** Uses `AppContext` and `sessionStorage` to maintain user and booking state across the entire application.
* **Mapbox Integration:**
    * Interactive map display.
    * Geocoding search for "from" and "to" locations with suggestions.
    * "Use Current Location" button (reverse geocoding).
    * Route drawing on the map using the Mapbox Directions API.
* **Multi-Step Booking Flow:**
    1.  **Map:** Select "from" and "to".
    2.  **Vehicle:** Choose "Bike", "Auto", or "Car".
    3.  **Quotes:** A live-polling page that fetches and displays prices as they arrive from the backend.
    4.  **Payment:** Select "Cash" or "Card" (and add a new card).
    5.  **Checkout:** A final summary page to confirm the booking.
    6.  **Status:** A post-booking page with the route map and "Cancel" / "Complete" buttons.
* **Layout & Navigation:** A beautiful, consistent UI with a main Navbar, back buttons, and protected routing.

---

## Tech Stack

* **Backend:** Node.js, Express, MongoDB (with Mongoose)
* **Frontend:** React (with Vite), `styled-components`
* **APIs & Services:** Mapbox (Maps, Geocoding, Directions)
* **Utilities:** `axios`, `react-router-dom`, `uuid`, `cors`

---

## Getting Started: Local Setup

To run this project, you need to run both the backend and frontend servers.

### Prerequisites

* [Node.js](https://nodejs.org/) (v16 or later)
* [MongoDB Community Server](https://www.mongodb.com/try/download/community) (running locally) or a MongoDB Atlas cluster.
* A [Mapbox](https://www.mapbox.com/) account to get an access token.

### 1. Backend Setup (`majorprojectrideone`)

1.  Navigate to the backend folder:
    ```bash
    cd majorprojectrideone
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `majorprojectrideone` root and add the following:
    ```ini
    # Your local MongoDB connection string
    MONGO_URI=mongodb://127.0.0.1:27017/RideoneApp

    # The port for the backend server
    PORT=5001

    # Your Mapbox token (for backend distance calculations)
    MAPBOX_TOKEN=pk.YOUR_MAPBOX_TOKEN_HERE

    # (Optional) Add your Uber server token here
    UBER_SERVER_TOKEN=
    ```
4.  Run the backend server:
    ```bash
    npm start
    ```
    Your API will be running at `http://localhost:5001`

### 2. Frontend Setup (`rideone-frontend`)

1.  Open a **new terminal** and navigate to the frontend folder:
    ```bash
    cd rideone-frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env.local` file in the `rideone-frontend` root:
    ```ini
    # Your Mapbox token (must be prefixed with VITE_)
    VITE_MAPBOX_TOKEN=pk.YOUR_MAPBOX_TOKEN_HERE
    ```
4.  Run the frontend development server:
    ```bash
    npm run dev
    ```
    Your React app will be running at `http://localhost:5173` (or similar).

### 3. (Optional) Seeding the Database

To add dummy test users to your database:
```bash
# In the backend (majorprojectrideone) terminal
npm run seed
To wipe all data from your database:

Bash
npm run seed:destroy

---



### 3. `DEPLOYMENT.md`

This file provides a clear, step-by-step guide on how to deploy this MERN application to production.

```markdown
# Deployment Guide

This guide covers deploying the MERN application (backend and frontend) to production. We have two separate projects that must be deployed independently.

* **Backend (`majorprojectrideone`):** A Node.js server. We will deploy this to **Render**.
* **Frontend (`rideone-frontend`):** A static React (Vite) app. We will deploy this to **Vercel**.

## Prerequisites

* A [GitHub](https://github.com/) account.
* A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (for the production database).
* A [Render](https://render.com/) account (for the backend).
* A [Vercel](https://vercel.com/) account (for the frontend).

---

## Step 1: Deploy the Database (MongoDB Atlas)

Your local database won't be accessible by your live servers.

1.  Log in to your MongoDB Atlas account.
2.  Create a new, free-tier (M0) cluster.
3.  In the "Database Access" tab, create a new database user (e.g., `rideone_admin`) with a secure password.
4.  In the "Network Access" tab, click "Add IP Address" and select **"Allow Access from Anywhere" (`0.0.0.0/0`)**. This is necessary for Render to connect.
5.  Click "Connect" on your cluster, select "Drivers," and copy the **Connection String (URI)**.
6.  Replace `<password>` with the user password you just created.
7.  **Crucially, add your database name** (`RideoneApp`) to the string, just before the `?`:
    * `mongodb+srv://...:...@...mongodb.net/RideoneApp?retryWrites=true&w=majority`

This string is your production `MONGO_URI`.

## Step 2: Deploy the Backend (to Render)

1.  Push your `majorprojectrideone` folder to its own GitHub repository.
2.  Log in to Render and go to your Dashboard.
3.  Click **New +** -> **Web Service**.
4.  Connect your GitHub account and select the `majorprojectrideone` repository.
5.  Give it a unique name (e.g., `rideone-backend`).
6.  Set the **Root Directory** to `./` (it should be the default).
7.  **Settings:**
    * **Build Command:** `npm install`
    * **Start Command:** `npm start`
8.  Click **"Advanced"** to add **Environment Variables**:
    * `MONGO_URI`: (Paste the MongoDB Atlas URI from Step 1).
    * `PORT`: `5001`
    * `MAPBOX_TOKEN`: (Paste your Mapbox token).
    * `UBER_SERVER_TOKEN`: (Leave blank or add your token).
9.  Click **"Create Web Service"**. Render will build and deploy your app.
10. Once live, Render will give you a public URL. Copy it.
    * Example: `https://rideone-backend.onrender.com`

## Step 3: Deploy the Frontend (to Vercel)

1.  Push your `rideone-frontend` folder to its own GitHub repository.
2.  Log in to Vercel and go to your Dashboard.
3.  Click **Add New...** -> **Project**.
4.  Connect your GitHub account and import the `rideone-frontend` repository.
5.  **Build & Output Settings:** Vercel is smart and will automatically detect this is a **Vite** project. You usually don't need to change anything.
    * Framework Preset: `Vite`
    * Build Command: `npm run build`
    * Output Directory: `dist`
6.  Expand the **Environment Variables** section:
    * Add `VITE_MAPBOX_TOKEN` and paste your Mapbox token.
7.  Click **"Deploy"**. Vercel will build and deploy your app.
8.  Vercel will give you a public URL.
    * Example: `https://rideone-frontend.vercel.app`

## Step 4: Final Configuration (Connecting Them)

Your app is live, but the frontend and backend can't talk to each other yet.

### A. Point the Frontend to the Live Backend

1.  In your **frontend** code (`rideone-frontend`), open all API files:
    * `src/api/auth.js`
    * `src/api/payment.js`
    * `src/api/ride.js`
2.  In each file, change the `baseURL` for `axios.create`:
    * **From:** `baseURL: 'http://localhost:5001/api/v1'`
    * **To:** `baseURL: 'https://rideone-backend.onrender.com/api/v1'` (Use your Render URL)
3.  Save, commit, and push these changes to GitHub. Vercel will automatically re-deploy your frontend.

### B. Allow the Backend to Trust the Frontend (CORS)

1.  In your **backend** code (`majorprojectrideone`), open `index.js`.
2.  Your app will get a CORS error. You need to tell the backend to trust your Vercel URL.
3.  Modify the `app.use(cors())` line:
    * **From:** `app.use(cors());`
    * **To:**
        ```javascript
        app.use(cors({
          origin: '[https://rideone-frontend.vercel.app](https://rideone-frontend.vercel.app)' // Use your Vercel URL
        }));
        ```
4.  Save, commit, and push this change to GitHub. Render will automatically re-deploy your backend.

Your MERN application is now 100% live and fully connected.