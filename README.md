# Fresh Basket website

A responsive static website for Fresh Basket, with a custom shopping-list builder and WhatsApp/email order handoff.

## Contact details configured
- WhatsApp: +91 95987 05515
- Email: sudhirsheat@gmail.com

## Files
- `index.html` — website content and structure
- `style.css` — responsive styling
- `script.js` — product selection and order message generation

## How orders work
- WhatsApp: opens a pre-filled message to the configured WhatsApp number. The customer must press **Send** in WhatsApp.
- Email: opens the customer's default email app with a pre-filled email to the configured address. The customer must press **Send** in their email app.

This static version does not send messages silently in the background. For automatic email delivery directly from the webpage, connect an email service such as EmailJS or add a backend.

## Publish using GitHub and Netlify
1. Extract `fresh-basket-website.zip`.
2. Create a new public or private repository on GitHub named `fresh-basket`.
3. Upload `index.html`, `style.css`, `script.js`, and this `README.md` to the repository root (not inside an extra nested folder).
4. In Netlify, choose **Add new site → Import an existing project**.
5. Connect GitHub and select the `fresh-basket` repository.
6. For a plain static site, leave **Build command** blank and set **Publish directory** to `.` (the repository root).
7. Click **Deploy**. Netlify will provide your website URL.

## Before launch
- Replace the sample product list in `script.js` with your actual available produce if needed.
- Confirm your delivery service area and delivery schedule.
- Test both order buttons on a phone. WhatsApp and email apps must be configured on the customer's device.
