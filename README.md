# NISSEI ECO website starter

A responsive React 19 + Vite website prepared for Vercel.

## Run locally
1. Install Node.js 20 or later.
2. Open this folder in VS Code.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed in the terminal.

## Deploy
Push this folder to a GitHub repository, import that repository in Vercel, and deploy. Vercel detects Vite automatically.

## Optional integrations
The website runs without API keys. The assistant uses a local bilingual FAQ fallback. To enable AI, add `OPENAI_API_KEY` and optionally `OPENAI_MODEL` as Vercel environment variables, then redeploy. Add the serverless endpoint in `api/chat.js` (included).

For real inquiry email delivery, configure `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, and `INQUIRY_FROM_EMAIL` in Vercel. The endpoint is in `api/inquiry.js`. Without these settings the form opens the visitor's email app with a prepared message; it does not silently claim that a message was sent.

## Important content handover
This is a functional recreation starter based on the visual and content brief provided in chat, not a source-code export or exact copy of the Base44 app. Replace sample copy, statistics, product data, videos, factory images and partner/customer logos with Nissei Eco-approved materials before public/company release. The company figures and logos described in the reference screenshot should be verified with the company before publication.
