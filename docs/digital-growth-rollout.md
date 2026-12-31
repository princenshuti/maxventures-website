# Maxventures digital growth rollout

## Corporate analytics activation

- Create a separate Google Analytics 4 property and web stream for https://www.maxventures.rw. Keep the existing ERP/shop property separate.
- Configure email redaction and sensitive-parameter redaction (text, email, phone, name, message, organisation, organization). Disable enhanced-measurement form interactions, outbound click collection and automatic history-based page views to avoid collecting personal form/WhatsApp URL data and duplicate events. Keep the website-controlled page views and custom events. Use analytics only for consented visitors.
- Set the corporate web stream measurement ID in the existing build setting NEXT_PUBLIC_GA_ID. Do not substitute the ERP tag, a secret, or a placeholder. Rebuild and verify.
- Connect the new property to OpenSEO. Mark generate_lead as a key event. Leave contact_click and social_follow_click as engagement indicators, not confirmed leads. Do not assign invented revenue values.
- Verify in DebugView: declining analytics makes no Google tag requests; allowing analytics enables page_view; successfully completing an approved test enquiry sends one generate_lead, failed enquiries send none; WhatsApp/email/phone clicks send only contact_click; social-profile clicks send only social_follow_click. Do not send a real sales enquiry during testing without authorization.

## Social campaign tracking

Use a verified live landing page and a stable campaign code. Example after the guides are live:

- LinkedIn: https://www.maxventures.rw/en/insights/choosing-cybersecurity-company-rwanda?utm_source=linkedin&utm_medium=organic_social&utm_campaign=cybersecurity_buyers_guide&utm_content=linkedin_checklist
- Facebook: https://www.maxventures.rw/en/insights/choosing-cybersecurity-company-rwanda?utm_source=facebook&utm_medium=organic_social&utm_campaign=cybersecurity_buyers_guide&utm_content=facebook_tip
- Instagram: https://www.maxventures.rw/en/insights/choosing-cybersecurity-company-rwanda?utm_source=instagram&utm_medium=organic_social&utm_campaign=cybersecurity_buyers_guide&utm_content=instagram_bio

Use Instagram bio or story links when captions are not clickable. Generate tags deterministically after AI writing; never place names, emails, client details, credentials, or personal data in the URL. Preview the exact destination and tags in the existing approval step. Verify a 200 response or the intended permanent redirect before sharing a guide. Use the live cybersecurity service page until the guide is verified. Keep distinct captions and authentic project evidence. Track platform-native reach, followers, interactions, and social sessions separately.

## Release

- Keep current canonical URL convention and existing redirect rules until a dedicated migration is validated. Do not change URLs solely because a crawler reports redirects.
- Run lint, static export, inspect the exported sitemap and guides, and review brand and mobile appearance.
- Deploy only after review. Verify both locale routes, both guides, the sitemap, contact form flow (without transmitting a real enquiry), and social links. Check Search Console indexing after release.
