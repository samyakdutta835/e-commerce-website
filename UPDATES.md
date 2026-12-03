# ShopEase frontend update notes

## Step 1 — Project and consistency fixes
- Fixed case-sensitive stylesheet imports for Product and Footer.
- Removed unused empty Button, Loader, and SearchBar placeholder files.
- Corrected favicon MIME type and added page metadata.
- Removed unused Axios and React Toastify runtime dependencies.

## Step 2 — Product catalogue and browsing
- Added product-specific descriptions and stock counts for all eight demo products.
- Homepage categories and product counts now come from the actual catalogue.
- Removed duplicate homepage feature content and unsupported product/sale claims.
- Category URLs now preselect the matching category on the shop page.
- Added price, minimum-rating, sorting, and clear-filter controls.
- Added image loading fallbacks and accessible wishlist states.

## Step 3 — Cart and checkout
- Centralised the shipping rule: ₹99 below ₹999; free shipping at ₹999 and above.
- Cart and checkout now display the same calculated shipping and order totals.
- Quantity controls respect each product's available stock.
- Buy Now adds the selected quantity and opens checkout.
- Added delivery form labels, required validation, phone/PIN checks, and mobile layout refinements.
- Online payment is explicitly disabled until a real backend/payment provider is connected; COD is the only demo method.

## Step 4 — Account and order flow
- Navbar now shows Profile/Sign Out for a signed-in demo user and Login when signed out.
- Login/registration return users to checkout when they were redirected there.
- New demo passwords are PBKDF2-hashed in browser storage; legacy demo passwords are upgraded on successful login.
- Order confirmation shows the generated order ID, total, payment method, and status.
- Profile order dates are formatted for display.

## Step 5 — Visual and accessibility polish
- Added a shared visual refinement stylesheet for typography, spacing, cards, buttons, filters, checkout, and responsive layouts.
- Added mobile navigation search, keyboard focus styles, reduced-motion support, and accessible labels.
- Replaced dead footer destinations/social placeholders with working in-app destinations or decorative icons.

## Step 6 — Repository and release readiness
- Fixed lint configuration for context modules that intentionally export providers and hooks.
- Made cart persistence discard malformed prices and items with no available stock; cart actions now reject sold-out items.
- Made browser storage removal resilient when storage is unavailable, and stopped registration from reporting success when account data cannot be saved.
- Added a skip link, social sharing metadata, and early font connections.
- Added GitHub Actions lint/build checks, EditorConfig defaults, and Vercel SPA route rewrites.
- Expanded setup and deployment guidance, including the frontend-only production limitations.

## Step 7 — Theme and newsletter refresh
- Added persistent light and dark themes with desktop and mobile controls and a pre-render theme restore.
- Added shared surface, text, and border tokens so catalogue, account, cart, and checkout screens follow the active theme.
- Reworked newsletter contrast and input styling so the message and signup form remain readable.

<<<<<<< HEAD
## Step 8 — Frontend checks
- Added dependency-free automated checks for cart normalization, stock limits, shipping totals, account input rules, and checkout delivery validation.
- Added the test command to the local scripts and GitHub Actions quality workflow.

=======
>>>>>>> 2e5b1888adb498a632a985af6b8a4f4127839334
## Important limitation
This remains a frontend-only demonstration. Local storage is user-editable and must not be treated as a secure database or authentication system. Password hashing in the browser does not make client-side auth production safe. Real catalogue, stock, orders, shipping, email, authentication, and payments must be enforced by a backend before launch.
