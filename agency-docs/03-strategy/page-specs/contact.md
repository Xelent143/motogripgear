# Contact Page Spec
**MotoGrip Gear**

**Purpose:** Support customer inquiries, enable multi-market contact information, and build confidence via multiple communication channels and store locator.

---

## Sections (Top to Bottom)

### 1. Page Header
**Content Needed:**
- Page title: "Contact Us"
- Subheading: "We're here to help. Reach out with questions about products, customization, shipping, or anything else."
- Optional hero image: Friendly team photo (if available) or leather detail shot

**Mobile Considerations:** Simple text header; optional image if bandwidth allows.

---

### 2. Contact Methods / Quick Links (3 Options)
**Content Needed:**
- 3 cards or buttons showing contact options:

  1. **Email Support**
     - Icon (envelope)
     - Label: "Email"
     - Email address: [PLACEHOLDER] (e.g., support@motogripgear.com)
     - Expected response time: "Typically 24 hours"
     - Click to send email or opens contact form pre-filled with support email

  2. **Live Chat / WhatsApp** (Optional)
     - Icon (chat bubble or WhatsApp logo)
     - Label: "Chat"
     - Message: "Available Mon–Fri, 9am–6pm GMT"
     - Button: "Open Chat" or link to WhatsApp business number [PLACEHOLDER]

  3. **Phone Support** (Optional)
     - Icon (phone)
     - Label: "Call"
     - Phone number: [PLACEHOLDER] (e.g., +44 123 456 7890)
     - Expected response time: "Available [days/hours]"
     - Click to call (tel: link on mobile, manual dial on desktop)

**Voice Notes:** Multiple channels build trust. Specific response times (not "we'll get back to you soon").

**Mobile Considerations:** Stack vertically, 1 per row. Full-width cards.

---

### 3. Contact Form
**Content Needed:**
- Form headline: "Send us a Message"
- Fields:
  - **Name** (text input, required)
  - **Email** (email input, required)
  - **Phone** (tel input, optional)
  - **Subject** (dropdown or text input, required):
    - "Product Question"
    - "Customization Support"
    - "Shipping Inquiry"
    - "Returns / Warranty"
    - "Partnership"
    - "Other"
  - **Message** (textarea, required, 10–500 characters)
  - **Inquiry Type** (optional):
    - "I'm asking about a product"
    - "I already placed an order"
    - "I want to customize"
    - "Other"
  - **Preferred Contact Method** (radio buttons):
    - Email (default)
    - Phone
    - WhatsApp (if available)
  - **GDPR Consent Checkbox** (required):
    - "I agree to receive marketing emails from MotoGrip" (optional consent)
    - "I have read the Privacy Policy and agree to contact me" (required consent)

- **Submit Button:** "Send Message" (full-width on mobile, 200px+ on desktop)
- **Loading state:** "Sending..." (shows while form processes)
- **Success state:** "Thanks for your message! We'll be in touch within 24 hours." + error recovery link

**Form Validation:**
- All required fields must be filled before submit
- Email format validation
- Phone number validation (if filled)
- Message character count validation
- Real-time validation feedback (show errors below each field)

**Mobile Considerations:**
- Full-width form (no side-by-side inputs)
- Large touch targets (44px minimum button height)
- Clear error messages, red highlight on errors
- Success message after submit, option to send another

---

### 4. Store Locator / Physical Locations
**Content Needed:**
- Section headline: "Visit Us In Person"
- Subheading: "We have physical locations across the USA, UK, and Europe"
- Interactive map (Google Maps embedded) showing all store locations
- Store cards below/beside map:

  **USA Stores:**
  - **New York**
    - Address: [PLACEHOLDER]
    - Phone: [PLACEHOLDER]
    - Hours: "Mon–Fri 10am–6pm, Sat 11am–5pm, Sun Closed"
    - Google Maps link
    - "Get Directions" button

  - **Los Angeles**
    - Address: [PLACEHOLDER]
    - Phone: [PLACEHOLDER]
    - Hours: "Mon–Fri 10am–7pm, Sat 10am–6pm, Sun 12–5pm"
    - Google Maps link
    - "Get Directions" button

  **UK Stores:**
  - **London**
    - Address: [PLACEHOLDER]
    - Phone: [PLACEHOLDER]
    - Hours: "Mon–Sat 10am–6pm, Sun 12–5pm"
    - Google Maps link
    - "Get Directions" button

  - **Manchester**
    - Address: [PLACEHOLDER]
    - Phone: [PLACEHOLDER]
    - Hours: "Mon–Fri 10am–6pm, Sat 10am–5pm, Sun Closed"
    - Google Maps link
    - "Get Directions" button

  **EU Stores:**
  - **Berlin**
    - Address: [PLACEHOLDER]
    - Phone: [PLACEHOLDER]
    - Hours: "Mon–Sat 10am–6pm, Sun Closed"
    - Google Maps link
    - "Get Directions" button

  - **Amsterdam**
    - Address: [PLACEHOLDER]
    - Phone: [PLACEHOLDER]
    - Hours: "Mon–Sat 10am–6pm, Sun 12–5pm"
    - Google Maps link
    - "Get Directions" button

**Voice Notes:** Specific addresses, actual phone numbers, real hours of operation. Shows global presence.

**Mobile Considerations:**
- Map full-width at top
- Store cards stack vertically below (1 per row)
- "Get Directions" button uses device's maps app (iOS/Android)
- Phone numbers are tel: links (tap to call)

---

### 5. FAQ / Frequently Asked Questions (Short)
**Content Needed:**
- Section headline: "Common Questions"
- 3–5 collapsible FAQ items (examples):
  1. "What's the best way to reach support?" → "Email is fastest; we respond within 24 hours. For urgent issues, call during business hours."
  2. "Do you have a return policy?" → "Yes, 30-day satisfaction guarantee. Free returns if you're not happy."
  3. "Can I customize a jacket in your store?" → "Yes! Visit us in-store to design your jacket on our 3D configurator or speak with our team."
  4. "How long does shipping take?" → "Standard 5–7 business days; express 2–3 days to UK/EU/US."
  5. "Can you help with warranty claims?" → "Absolutely. Contact us with your order number and we'll help."

**Voice Notes:** Real questions + answers. Link to detailed pages (/shipping/, /returns/, etc.) for more info.

**Mobile Considerations:** Accordion format (click to expand/collapse).

---

### 6. Newsletter Signup (Optional)
**Content Needed:**
- Section headline: "Stay Updated"
- Subheading: "Get weekly leather care tips, new product announcements, and customization inspiration."
- Email input + "Subscribe" button
- Privacy note: "We respect your privacy. No spam, just good stuff."

**Mobile Considerations:** Full-width input, full-width button.

---

### 7. Footer
**Content:** Standard footer (see website-blueprint.md)

---

## Primary CTAs
1. **"Send Message"** (contact form submit button)
2. **"Get Directions"** (per store location, opens maps app)

## Secondary CTAs
- Email link (email:support@motogripgear.com)
- Phone link (tel:+44 123 456 7890)
- WhatsApp link (if available)
- Store page link (if dedicated stores page exists)
- FAQ links (to detailed pages)

---

## Required Content / Assets

| Item | Format | Notes |
|---|---|---|
| Contact form | HTML form | Server-side validation + email notification |
| Google Maps embed | iframe or Maps SDK | All 6 store locations plotted |
| Store location data | JSON or CMS | Addresses, phone, hours for each location |
| Optional team photo | JPG/WebP | Real team members (not stock photos) |
| Icons | SVG | Email, phone, chat, map icons |

---

## Technical Considerations

### Form Submission
- Form validation: Client-side (JavaScript) + Server-side (Express)
- Email notification: Send confirmation email to user + support team email with form data
- Spam prevention: CAPTCHA (reCAPTCHA v3 recommended; invisible to user) or similar
- Success/error messages: Clear feedback after submission
- Optional: Save form submissions to database for CRM integration

### Google Maps
- Embed map with all 6 store locations
- Show store info on marker click (address, phone, hours)
- "Get Directions" link uses Google Maps app

### Accessibility
- Form labels linked to inputs
- Required field indicators (red *)
- Error messages clear and actionable
- Map has keyboard navigation support
- Phone numbers and emails are proper links (tel: and mailto:)

---

## Mobile-First Layout

**Portrait:**
```
┌────────────────────────┐
│ Page Header            │
├────────────────────────┤
│ Email Support Card     │
│ Chat Support Card      │
│ Phone Support Card     │
├────────────────────────┤
│ Contact Form           │
├────────────────────────┤
│ Google Map (full-width)│
├────────────────────────┤
│ New York Store         │
│ Los Angeles Store      │
│ London Store           │
│ Manchester Store       │
│ Berlin Store           │
│ Amsterdam Store        │
├────────────────────────┤
│ FAQ                    │
├────────────────────────┤
│ Newsletter Signup      │
└────────────────────────┘
```

---

## How This Reinforces the Memorable Difference

✅ **Multi-market presence:** 6 physical store locations (US, UK, EU) show global reach  
✅ **Multiple contact methods:** Email, phone, chat = premium customer service  
✅ **Quick response times:** "24 hours" is specific and credible  
✅ **In-store customization option:** "Design in-store on our 3D configurator" drives traffic to stores  
✅ **Global shipping clarity:** Specific timelines build trust  

**Bottom line:** Contact page builds confidence that MotoGrip is a professional, well-established brand with real presence across 3 continents.

