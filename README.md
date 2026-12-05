# GreenStoreFinds

A simple gardening-focused affiliate website for GitHub Pages.

## Pages
- Home: `index.html`
- Categories: `indoor-plants.html`, `outdoor-plants.html`, `pots-planters.html`, `gardening-tools.html`
- Information: `about.html`, `contact.html`, `privacy-policy.html`, `disclosure.html`

## Add or edit products
Edit `data/products.json`. Use one of these category values:
- `indoor`
- `outdoor`
- `pots`
- `tools`

For each product, update `name`, `description`, `image`, `amazonUrl`, and `meeshoUrl`.
Use a relative image path such as `images/products/monstera.jpg`.
Leave a retailer URL empty if you do not have an approved affiliate link for that retailer.

Set `featured` to `true` to show the product in the homepage Featured Finds section.

## Before publishing
1. Replace `YOUR-EMAIL@example.com` in `contact.html`.
2. Review and customize `privacy-policy.html` to match the services and tracking tools you actually use.
3. Confirm your participation and disclosure wording for each affiliate programme before publishing affiliate links.
4. Add real product images that you are permitted to use.
5. Add only your own approved affiliate tracking URLs.
6. Test every page and link on mobile and desktop.

## GitHub Pages
Upload the contents of this folder to the root of a GitHub repository. In repository Settings > Pages, select deployment from the `main` branch and `/ (root)`.
