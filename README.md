# KaamHetu — Static GitHub Pages website

A responsive static website for hourly and daily labour and house-help service enquiries.

## What's included

**Customer-facing language / ग्राहक भाषा:** English appears first, with Hindi directly below it across the homepage, navigation, service selection, booking guidance, WhatsApp prompts, About, Contact and payment return pages. There is no language toggle.

- City-first booking journey.
- Labour and House Help service selection.
- Four city tiers and eight Cashfree form slots (one per tier + service).
- WhatsApp click-to-chat integration: **+91 82107 79362**.
- Payment return pages: `payment-success.html` and `payment-failure.html`.
- Responsive styling and editable city configuration.
- Bilingual customer-facing content: English first, Hindi directly underneath throughout the website.

## Important: configure Cashfree before launch

Open `js/config.js` and replace all eight `REPLACE-WITH-CASHFREE...` placeholder URLs with the exact hosted form URLs from your Cashfree account.

The form routing is:
- Tier 1: Labour / House Help
- Tier 2: Labour / House Help
- Tier 3: Labour / House Help
- Tier 4: Labour / House Help

Each Cashfree form should offer the customer's hourly/daily choice and its own correct price. This website does not calculate or display prices.

In each relevant Cashfree form/dashboard, configure the return URLs after you publish the site:
- Success/return URL: `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/payment-success.html`
- Failure/return URL: `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/payment-failure.html`

Replace the username and repository with your actual GitHub Pages address. Cashfree's available redirect configuration can vary by product/form type; use the return/redirect settings provided in your Cashfree dashboard.

**Payment security limitation:** GitHub Pages is static. A redirect to `payment-success.html` does not independently prove that a payment succeeded. Do not treat a booking as paid based only on the page load. For verified payment status, use Cashfree's trusted transaction status/webhook integration through a secure backend or serverless function. Never put Cashfree secret keys in this repository or browser JavaScript.

## City configuration

Edit `js/cities.js`. Current starter list:
- Tier 1: Bengaluru, Mumbai, Kolkata, Chennai, Hyderabad, Delhi, Pune.
- Tier 2: Ahmedabad, Jaipur, Lucknow, Surat, Indore, Bhopal, Patna, Nagpur, Kochi, Coimbatore, Visakhapatnam, Bhubaneswar.
- Tier 3: Gaya, Nawada, Jehanabad, Dehri, Begusarai, Purnia, Sasaram, Hazaribagh, Darbhanga, Munger.
- Tier 4: Sherghati.

**Tier 2 and Tier 3 entries are starter suggestions only.** Confirm your own city-tier policy and edit the list before launch. Sherghati is set to Tier 4 as requested.

## Publish on GitHub Pages

1. Create a GitHub repository, for example `kaamhetu`.
2. Upload the contents of this folder to the repository root (not the containing ZIP folder).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.
7. Update Cashfree return URLs using the final published URL.
8. Test every city tier, both services, WhatsApp and payment redirects.

For a custom domain, configure `kaamhetu.com` under GitHub Pages → Custom domain, then add the DNS records GitHub specifies at your domain registrar. Enable HTTPS once DNS is ready.

## Encrypted payment-page details

The JSON below stores the success/failure page metadata and suggested Cashfree return URL patterns in encrypted form. Keep the decryption passphrase outside the public repository. The passphrase is supplied separately with the ZIP.

```json
{
  "algorithm": "AES-256-GCM; key derived with PBKDF2-HMAC-SHA256 (310,000 iterations).",
  "salt_base64": "sSMNyVnBe2cFKgwmaI42Vw==",
  "nonce_base64": "jDg9JzgfqGOO1NtC",
  "ciphertext_and_tag_base64": "rxsgFahGeG0AUF4Ga3GslclZ9i49KZNREXculDY18kYHYhayFk6XIRgFNJ0UUxyZl4Ml2noLcmqApfAtO+IR8UzJOw3Q5W43UPoFCXcDP3kys7uLkHCXqeDf8mViSXEtZVhvBiwQJ2kJ6RgMoMJxzurYIPN46qa573jZ/Up9GHJQq4/QXD83ZcO4FnxGPlzIGbTmu9LHU23RHsIiOWqrymjlQ+OqHNfvHaAmvMw72q7TyMuGSFdGOR2sYuo3WJcusYWQbmF6VSU/ci4BiGsjX1pOS4aWDRaXKUbB6xyhsCw6O00nT2YmUe7CqBsqx9VLKLG74CYKe49uvw+kUPm1FejBw7opEa8ibbUpTqKvgfsfFctmXDtb2mehqiThOc5S4Yjs9U5HSRrY/it97uoKdHPwNh7gl88Iz7ub9AlmNSgBO5+5qKZeVzBdlQKitM5QXjaJOA4sXm+pLrIvFVT7y94uJk888TKrUWso1bZOcEzI47K0YqkeDUAN3mqZ4BtOPzqHgsbWInel6mr35+vTTDo7bOqXO18DonI0rXVviF2TbvU6PvO0F01N/MZrdSM5TzDrEBb0LW7pcBPwtdTRLkxU0TPtszBZuiZG/F1nzsAuaRJj2OmiM7YUQ56wmGPx0RLohI1B0CgyljpJT38wNxQdZtfVVg5HjbtoH8gAHW5psQetTA5pCFC4cGcXY1OFdTIDjq4zMlRfcv5bbPRnIRw8VcP8KHtbE7yrvtWO4UNMryQOu3HEJfXhcH4xkk8clXDrSOyXATvJr7hacOcgN+JKi8HgDQ4OHxgrlzWKg21I+8qwPcm3UAY2kLR4QpOlXt1eHTTxynzw4zbcvDdbAM8MMz7K8AUWYlT0JPlJrZZwuyXShR32/kNaaq9aDs34Cb4aZdo905Dxmg0RN5ts86hSRc9rjXeLRkvNZFiM1xpDTob3FmwipnfSXeaBvwC2QPsz8jnF0pUHp7+oESTn+2CcG8CemLF/n31K8r5YwHhmQ5pgeBba"
}
```

## WhatsApp integration

The site uses click-to-chat links to `https://wa.me/918210779362`. The customer chooses to send the prefilled message in WhatsApp. This is not an automated WhatsApp chatbot or an automatic booking confirmation system.

## Before going live

- [ ] Replace all eight Cashfree form placeholders.
- [ ] Confirm Tier 2 and Tier 3 city assignments.
- [ ] Confirm hourly and daily choices exist in each Cashfree form.
- [ ] Configure Cashfree return URLs.
- [ ] Add a secure payment verification service if verified paid status is required.
- [ ] Test on a phone and desktop.
- [ ] Confirm your business contact, policies, service coverage and customer support process.


## Branding and search previews
The site includes `favicon.svg` for browser tabs and app shortcuts, plus page metadata for search snippets and social link previews. Update each page's title and description if its content changes.


## Legal pages / कानूनी पेज

The site includes bilingual draft pages: `privacy-policy.html`, `terms-and-conditions.html`, and `refund-policy.html`. These are general templates, not legal advice. Before launch, complete the legal operator/business identity, grievance contact details, exact cancellation cut-offs, refund eligibility, deductions and response timelines. Ensure the wording matches the actual service model and Cashfree configuration.

वेबसाइट में गोपनीयता नीति, नियम व शर्तें और रिफंड नीति के द्विभाषी प्रारूप शामिल हैं। ये कानूनी सलाह नहीं हैं। लॉन्च से पहले व्यवसाय/कानूनी संचालक की पहचान, शिकायत संपर्क, रद्दीकरण समय-सीमा, रिफंड पात्रता, कटौतियाँ और जवाब देने की अवधि पूरी करें।


### Direct phone support
The homepage help section and Contact page include a direct call link (`tel:+918210779362`) alongside WhatsApp. On supported phones, tapping it opens the phone dialler.
