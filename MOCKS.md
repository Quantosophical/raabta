# Raabta Mock Implementations

This document tracks all features, variables, and API keys that are currently mocked.
When moving to production, review this list to replace mock code with real integrations.

## 1. OTP Verification
- **Status:** Mocked
- **Location:** `server/src/controllers/authController.ts` (or equivalent auth route)
- **Action Required:** Remove hardcoded OTP logic (e.g. `123456`) and integrate MSG91 or Twilio APIs to send real SMS.

## 2. Environment Variables
- **Status:** Mocked
- **Location:** `server/.env` and `mobile/.env`
- **Action Required:** Replace all the following values with real ones:
  - `JWT_SECRET`
  - `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`
  - `CLOUDINARY_CLOUD_NAME` / API Keys
  - `ANTHROPIC_API_KEY` (Claude API)
  - `MSG91_AUTH_KEY`
  - `FIREBASE_SERVER_KEY`
  - `GOOGLE_CLIENT_ID`
  - `GOOGLE_MAPS_API_KEY`

## 3. Database
- **Status:** Connected via PostgreSQL but `DATABASE_URL` is pointing to localhost.
- **Action Required:** Provide the production database connection string.

## 4. Payment Flow (Razorpay)
- **Status:** Test Mode
- **Action Required:** Use Razorpay live keys instead of test keys and ensure webhook signature verification is enabled and tested against live servers.

## 5. Anthropic Claude (AI)
- **Status:** Awaiting actual SDK integration or using stub responses if key is missing.
- **Action Required:** Ensure valid `ANTHROPIC_API_KEY` is present to handle genuine conversational API.

## 6. Location & Maps
- **Status:** Basic react-native-maps implementation without actual Google Maps API Key billing enabled potentially.
- **Action Required:** Make sure Google API keys are restricted to production bundle IDs and have billing established.
