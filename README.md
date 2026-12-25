# MedOps360

Responsive Next.js web app for evaluating hospital administration workflows with synthetic records. No clinical use or identifiable patient information. This is an MVP.

## Run

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. The website is at / and the browser-local demo opens at /?demo=1. The install manifest starts in the demo. Network access is required for initial loading. Changes are local to the current browser origin and can be cleared by removing the medops-demo-v1 local storage key.

Run `npm run build` for compilation and type checks. Run `npm test` after building. Playwright starts the production server if necessary. Set CHROME_PATH if Chromium is outside /usr/bin/chromium. Run `npm start` to serve the build on port 3000.

## Optional cloud staging

1. Create a dedicated Firebase test project, review billing and set budget alerts. Register a web app. Enable email and password authentication and create a Firestore database in locked mode. No Admin SDK keys are needed.
2. Copy .env.example to .env.local and enter the web app's public apiKey, authDomain and projectId. Set NEXT_PUBLIC_CONTACT_EMAIL to a monitored public address to enable email draft requests. Restart after changes. Unconfigured builds offer a self-guided demo.
3. Review firestore.rules and test with the Firebase emulator before deployment. Using an authorized Firebase CLI, run `firebase deploy --only firestore:rules --project YOUR_STAGING_ID`. Each verified owner has one workspace under hospitals/{uid}/records. Test verification, password reset, sign-out, persistence and denial of anonymous, unverified and cross-owner reads and writes with two accounts. Demo records never sync to Firestore.
4. Import the GitHub repository into Vercel using the Next.js preset, repo root, Node 24 and npm lockfile. Configure the public variables separately for staging and production, rebuild and deploy. Configure the custom domain using Vercel's DNS instructions, confirm HTTPS, and add the exact staging and custom hostnames to Firebase Authentication authorized domains. Keep Firebase rules deployments separate.

## Scope

The ten modules are administrative registers with record editing, status tracking, search and CSV export. Stock status is set manually. Dates use local time. There is no clinical record system, offline sync, staff role delegation, audit trail, messaging, document storage, background automation, AI integration or payment processing. The cloud path requires independent testing and privacy/security review before expansion. Use only synthetic data.
