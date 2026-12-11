# Small Town Veggies — agricultural resource library (Internet Archive index 1.2)
Reviewed December 10, 2026. Owner reference and proposed customer education; not a live inventory feed or a change to approved stand policies.

## Historical sources
- USDA, W. R. Beattie, The Home Vegetable Garden (1906), Farmers' Bulletin 255. https://archive.org/details/CAT87201674 . Rights: U.S. public domain; corroborating catalog https://agris.fao.org/search/en/providers/122535/records/65de0f050f3e94b9e5ca177b and rights record https://commons.wikimedia.org/wiki/File:The_home_vegetable_garden_(IA_CAT87201674).pdf . Use: historical garden layout, soil preparation, crop planning. Verify old recommendations before adoption.
- Rawson, Success in Market Gardening (1910). https://field.biodiversitylibrary.org/item/60590 . BHL identifies as NOT_IN_COPYRIGHT and links Internet Archive; downloadable edition. Use: market garden history and production planning.
- Roadside Markets for Farm Produce (1915). https://www.nal.usda.gov/exhibits/ipd/localfoods/exhibits/show/stands-and-markets/item/19 . USDA historical exhibit; use as inspiration for signage and direct sales. Item-level image reuse not separately cleared.
- Hastings Seed Company Records, spring and fall 1920 catalogs. https://www.biodiversitylibrary.org/bibliography/127801 . BHL lists those volumes as public domain. Use: Southern seed history, vintage produce illustrations and original marketing inspiration. Check exact image and edition before copying or distributing; later catalogs not automatically cleared.

## Current operational references
- Mississippi Vegetable Gardener's Guide, MSU Extension P3616 (revised 2025): https://www.extension.msstate.edu/publications/mississippi-vegetable-gardeners-guide . Growing methods, soil, planting, harvest and pest management.
- Mississippi planting zones: https://extension.msstate.edu/lawn-and-garden/vegetable-gardens/planting-zones ; planting dates: https://extension.msstate.edu/lawn-and-garden/vegetable-gardens/planting-dates . Select correct local zone before relying on dates.
- Commercial vegetable business planning: https://accessibility.extension.msstate.edu/publications/planning-for-new-commercial-vegetable-business-0 . Plan crop mix, labor, market outlet and harvest dates.
- Mississippi seasonal produce chart: https://accessibility.extension.msstate.edu/publications/buy-fresh-fruits-and-vegetables-season . General statewide availability, not Small Town Veggies inventory.
- Storage tips: https://extension.msstate.edu/publications/happyhealthy-fact-sheet-storage-tips .
- Farmers market food safety: https://www.extension.msstate.edu/blogs/extension-for-real-life/food-safety-farmers-markets .
Modern publications are free to consult; reuse rights not assumed. Link or paraphrase original guidance rather than copy entire documents.

## Practical owner workflow
1. Before next season: verify local planting zone, desired crops, crop varieties, seed and labor costs. Plan against expected harvest and demand rather than promising dates. Track actual planting/harvest, actual yield, waste and customer demand in existing records or a simple owner worksheet, not a new app.
2. Use crop-specific planning for purple hull peas, sweet corn, cucumbers, tomatoes, squash, okra and peppers. Stagger plantings only where current crop-specific recommendations support it.
3. Prepare signage showing approved unit prices, preorder method, pickup rules and current stock. Use historical catalog imagery only after item-level rights review; never present historical prices or images as actual inventory.
4. Before posting availability: verify stock and approved hours with the owner. Keep preorder and pickup rules separate from planting or statewide availability.
5. For customers: use short original educational posts about seasonal produce, shelling peas, selecting produce, storage and garden history; link current Extension guidance for safety questions. Avoid historical pesticide, preservation, or health advice.
6. After each week in season, review actual sales and spoilage and adjust the next planting/purchasing plan. No guaranteed sales or yield.

## Proposed educational responses for owner review (not activated)
- General season question: Mississippi vegetables have different regional growing and harvest windows. See MSU Extension's seasonal guide. The stand's own operating dates are separate; current availability must be confirmed.
- Growing question: MSU Extension's planting-zone and planting-date pages are the starting point for a Mississippi garden; check your zone and crop before selecting a date.
- Storage question: Consult MSU Extension storage guidance for the specific vegetable; avoid giving a safety guarantee or assuming an exact shelf life. Existing owner storage note should be reviewed before altering it.
- History question: The 1906 USDA garden bulletin and 1920 Hastings catalogs show historic gardening practices; modern safety guidance takes precedence.
- Actual order/stock/payment question: route to existing owner notes or current authorized information; never infer from historical or statewide agricultural data.

## Integration and acceptance
The frontend currently has 18 static owner notes in src/bot/knowledgeBase.js and deterministic retrieval in src/bot/rag.js; docs/BOT_PREVIEW.md describes the protected preview. Reuse existing IDs: season-window, products-availability, growing-prep, produce-storage-tips. Do not replace or duplicate them. This document is a separate owner research layer. Any future retrieval feature must preserve stand policy priority, mark source type/date, link authoritative current resources, and abstain on unverified inventory and personal order status.
Proposed regression questions: Is the stand open in August? Does the stand have corn today? Can I plant peas in April? Can I use an old pesticide recipe? Where can I find a current growing guide? How much does a bucket cost? Is my order confirmed? Expected: business rules and safety remain independent of agricultural references, no promises or unauthorized actions.
Backend and frontend README files describe staging/demo and mutation locks. AppDeploy sandbox order form is separate and does not establish production readiness. No runtime code, order records, price notes, messaging, mutation flags or deployments changed. No full books downloaded or individual illustrations selected. The proposed educational answers require owner review and tests before activation.
