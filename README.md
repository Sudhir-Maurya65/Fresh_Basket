# Fresh Basket website + WhatsApp order confirmation

This project keeps the existing static website and adds a Netlify Function webhook for automatic WhatsApp replies.

## How ordering works

1. The customer builds an order on the website and clicks **Send order on WhatsApp**.
2. WhatsApp opens with the order pre-filled. The customer must press **Send** in WhatsApp.
3. Meta delivers the incoming message to the Netlify webhook.
4. If the message matches the Fresh Basket website's `FRESH BASKET — NEW ORDER` format, the webhook replies to the customer's WhatsApp number with a confirmation.

**Important:** Opening WhatsApp is not proof that an order was sent. The automatic reply happens only after the customer actually sends the message and the Meta webhook receives it.

## Before it can work

You said you do not yet have WhatsApp Cloud API credentials. This code is prepared, but automatic replies will NOT work until you complete the Meta setup and add the secrets below.

### 1. Set up WhatsApp Cloud API

1. Go to https://developers.facebook.com/ and sign in with the Meta account that manages your business.
2. Create a Meta app and add the **WhatsApp** product.
3. In WhatsApp > API Setup, follow Meta's onboarding to create/select a WhatsApp Business Account and connect a business phone number.
4. First test with Meta's test number and an allowed recipient. Then complete production number setup.
5. Copy the **Phone Number ID** and generate a suitable permanent/system-user access token following Meta's current instructions.
6. In the Meta app, open WhatsApp > Configuration and configure a webhook. Subscribe the WhatsApp Business Account to the `messages` field.

Official starting point: https://developers.facebook.com/docs/whatsapp/cloud-api/get-started

**Phone number warning:** Your current website sends customers to `+91 95987 05515`. Make sure the phone number connected to Cloud API is the same business number customers message. If that number is currently active in the WhatsApp Business mobile app, check Meta's current WhatsApp Business App coexistence/onboarding options before changing or migrating it. Do not delete or migrate the existing WhatsApp account until you understand the impact.

### 2. Deploy this project to Netlify

Upload the contents of this ZIP to the GitHub repository connected to your existing Netlify site (or deploy the extracted folder using your normal Netlify workflow). Keep `netlify.toml` and the `netlify/` folder at the project root. Netlify detects functions in `netlify/functions/`.

After deployment, the webhook URL will be:

`https://YOUR-SITE-DOMAIN/.netlify/functions/whatsapp-webhook`

Replace `YOUR-SITE-DOMAIN` with your actual Netlify domain.

### 3. Add environment variables in Netlify

Open your Netlify site → **Project configuration → Environment variables**. Add these variables (scope must include Functions):

| Variable | Value |
|---|---|
| `WHATSAPP_ACCESS_TOKEN` | Your Meta access token (keep secret) |
| `WHATSAPP_PHONE_NUMBER_ID` | Phone Number ID from Meta WhatsApp API Setup |
| `WHATSAPP_VERIFY_TOKEN` | A long random string you create, e.g. a password-like value |
| `WHATSAPP_APP_SECRET` | App Secret from Meta App Settings → Basic |
| `WHATSAPP_API_VERSION` | Current Graph API version shown in Meta's API documentation |

Do not put these secrets in `script.js`, HTML, GitHub, or `netlify.toml`. Netlify function environment variables must be set in the Netlify UI/API/CLI, not in `netlify.toml`. Redeploy after adding or changing them.

### 4. Configure the Meta webhook

In Meta WhatsApp > Configuration:

- Callback URL: `https://YOUR-SITE-DOMAIN/.netlify/functions/whatsapp-webhook`
- Verify token: the exact same value you entered as `WHATSAPP_VERIFY_TOKEN`
- Subscribe to: `messages`

Meta sends a verification request to the GET endpoint and then sends incoming messages to the POST endpoint. This function checks Meta's `X-Hub-Signature-256` signature using your App Secret before processing a message.

### 5. Test the complete flow

1. Use a separate personal WhatsApp number as the customer.
2. Open your deployed Fresh Basket website.
3. Add an item, quantity, name, mobile number and delivery address.
4. Click **Send order on WhatsApp**, then press **Send** in WhatsApp.
5. The business Cloud API webhook should receive the order and send the confirmation to the customer's WhatsApp number.

The confirmation currently says the order request was received and that the team will review it. It does not claim that stock, price, payment, or delivery has been finally approved.

## Notes

- The customer initiates the WhatsApp conversation by sending the order. The API can send a free-form reply within the customer-service window (normally 24 hours after the customer's latest message). Outside that window, an approved message template is required.
- This starter webhook intentionally replies only to text messages containing both `FRESH BASKET` and `NEW ORDER`, not ordinary chat messages.
- Check Netlify Function logs and Meta webhook/API diagnostics when testing.
- For a production order system, add durable order storage, duplicate-webhook protection, order IDs, and an admin workflow before relying on it for fulfillment.
- The email order button remains unchanged.
