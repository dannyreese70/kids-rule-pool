# Kids Rule Pool — Square Product List

Create one Square Payment Link per product (Square Dashboard → Payments → Payment Links, or the Checkout API). Paste each checkout URL into `shop-config.json` under `checkout` using the product id. Empty URLs show "Coming soon" in the shop.

| Product id | Name | Price | Description |
|---|---|---|---|
| coins_small | Pocket of Coins | $0.99 | 300 coins to spend on cosmetic items in the Kids Rule Pool shop. |
| coins_medium | Bag of Coins | $1.99 | 700 coins to spend on cosmetic items in the Kids Rule Pool shop. |
| coins_large | Chest of Coins | $4.99 | 2,000 coins to spend on cosmetic items in the Kids Rule Pool shop. |
| bundle_roadhouse | Roadhouse Bundle | $2.99 | Cosmetic bundle: Golden Spur cue, Burgundy Parlor table, and Gold Ring avatar frame. |
| bundle_star | Lone Star Bundle | $3.99 | Cosmetic bundle: Lone Star Stripe cue, Texas Sunset ball set, Gold Star avatar, and Star Frame. |
| bundle_family | Family Fun Bundle | $4.99 | Every cosmetic item in the shop (all cues, tables, ball sets, avatars, and frames), plus Remove Ads. |
| remove_ads | Remove Ads | $1.99 | Hides the ad spots shown between games. (Ads are currently off for everyone.) |

All items are cosmetic only and never change gameplay. Suggested Square setting: collect the buyer's email so the unlock code can be sent with the receipt.
