LETHABONG TRADING — WEBSITE REDESIGN

Files
- index.html: website structure and content
- style.css: responsive styling
- script.js: sample catalogue, search, filters, shopping cart and WhatsApp checkout

BEFORE GOING LIVE
1. Open script.js and replace WHATSAPP_NUMBER = "27XXXXXXXXX" with your WhatsApp number, digits only (South African example: 27821234567).
2. Replace the sample products in the `products` array with your real product names, prices and image URLs. The displayed catalogue currently contains sample/demo products and prices.
3. Check all product image URLs and replace them with images you have permission to use.
4. Test the cart and WhatsApp checkout.

PUBLISH ON GITHUB PAGES
1. Download/keep a backup of your current repository before replacing anything.
2. In your GitHub repository, remove the old website files and folders you no longer want. Do not delete repository Settings or the repository itself.
3. Upload index.html, style.css and script.js to the repository root (the top level, not inside an extra folder).
4. Commit the changes to the branch configured for GitHub Pages (usually main).
5. Ensure GitHub Pages is configured to publish from that branch and the root folder.
6. Wait for the Pages deployment, then visit your existing site URL.

GitHub Pages looks for an entry file such as index.html in the publishing source. See:
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

This is a static storefront. It does not process card payments or manage inventory/orders on a server. WhatsApp is the checkout handoff.
