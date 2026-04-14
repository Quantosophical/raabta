# 🤝 Raabta

**Raabta** is a robust, full-stack, on-demand professional services marketplace platform tailored specifically for Jammu & Kashmir. It bridges the gap between local verified service providers (plumbers, guides, healthcare professionals, wellness experts, etc.) and native customers or tourists seeking reliable services.

With a heavy focus on a culturally localized aesthetic, real-time tracking, seamless matching, and a built-in multi-lingual AI Assistant ("Waqt AI"), Raabta aims to be the standard application for gig-economy interactions in the region.

---

## ✨ Key Features

- **Multi-Role Authentication:** Dedicated dashboards and interfaces for **Customers**, **Providers**, and **Admins**.
- **Tourist Mode:** Specialized UI flows targeting the specific needs of visitors to the region.
- **Waqt AI Assistant:** Powered by Anthropic Claude, this intelligent chatbot assists customers in Kashmiri, Urdu, and English to quickly define requirements and find the perfect provider.
- **Real-Time Booking & Tracking:** Integrated with Socket.io to support real-time provider location broadcasts (en route) and dynamic booking status updates.
- **Live Chat:** In-app real-time messaging between Customers and Providers.
- **Secure Payments:** Earning and payment pipelines designed for scalability, integrating with Razorpay.
- **Granular Reviews & Notifications:** Rich history state, localized push notifications, and detailed review tracking.

---

## 🛠️ Technology Stack

**Frontend (Mobile App - `waqt/`)**
- [React Native](https://reactnative.dev/) & [Expo](https://expo.dev/) (App Framework)
- [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- [Zustand](https://github.com/pmndrs/zustand) (Global State Management)
- [@tanstack/react-query](https://tanstack.com/query/latest) (Server State & Caching)
- Native Modules: React Native Maps, Expo Location, Expo Camera.

**Backend (`server/`)**
- [Node.js](https://nodejs.org/) & [Express](https://expressjs.com/) (API Framework)
- [TypeScript](https://www.typescriptlang.org/) (Type Safety)
- [Socket.io](https://socket.io/) (WebSockets / Real-time events)
- [Prisma](https://www.prisma.io/) (Next-generation ORM)
- [PostgreSQL](https://www.postgresql.org/) (Relational Database)

**Third-Party Integrations**
- **Cloudinary:** Image & Media asset management.
- **Razorpay:** Order handling & transactions.
- **Anthropic Claude:** Generative AI for "Waqt AI".
- *(Upcoming)* **MSG91 / Twilio:** Real OTP delivery.

---

## 📁 Repository Structure

```text
raabta/
├── server/               # Node.js + Express Backend API
│   ├── prisma/           # Database schema & migrations
│   ├── src/              # Source code (controllers, routes, utils)
│   └── package.json      
├── waqt/                 # Expo + React Native Mobile Application
│   ├── app/              # Expo Router screens ((tabs), (auth), etc.)
│   ├── assets/           # Static assets, fonts, icons
│   ├── constants/        # Theme tokens (Colors, Typography)
│   ├── store/            # Zustand global state configurations
│   └── package.json
└── MOCKS.md              # Documentation of development integration mocks
```

---

## 🚀 Getting Started

Follow these steps to run Raabta locally on your machine.

### Prerequisites
- Node.js (v18+)
- PostgreSQL installed and running locally (or provide a remote connection string).
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator.

### 1. Database Setup & Backend Initialization
Navigate to the `server` directory and install dependencies:
```bash
cd server
npm install
```

Create a `.env` file inside the `server/` directory. You can reference the actual required variables in `MOCKS.md`, but at a minimum you'll need:
```env
PORT=3000
SOCKET_PORT=3001
DATABASE_URL="postgresql://user:password@localhost:5432/raabta_db?schema=public"
JWT_SECRET="your_super_secret_jwt_string"
```

Push the Prisma schema to your PostgreSQL database and seed initial data (if configured):
```bash
npx prisma db push
# npx prisma db seed 
```

Start the backend server in development mode:
```bash
npm run dev
```
*The API should now be running on `http://localhost:3000` and Socket.io on `http://localhost:3001`.*

### 2. Mobile App Initialization
Open a new terminal window, navigate to the `waqt` directory, and install dependencies:
```bash
cd waqt
npm install
```

Create a `.env` file inside the `waqt/` directory outlining the API target:
```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

Start the Expo development server:
```bash
npm start
```
Press `i` to open the iOS simulator or `a` to open the Android emulator.

---

## 🚧 Development Status & Mocks
Raabta is actively under development. Several key services are running under "mocked" scenarios for development velocity (such as OTP verification bypassing, simulated payment events, etc.). 

Please refer to the `MOCKS.md` file located in the root directory for a comprehensive list of mocked integrations that must be addressed prior to a production release.
