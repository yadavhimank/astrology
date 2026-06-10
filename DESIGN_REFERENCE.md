# DIVYADRISHTI — Complete Design & Content Reference
# Drop this file in your project root. Reference it in every prompt:
# "Follow DESIGN_REFERENCE.md for all tokens, content, layout, and patterns."

---

## 1. BRAND

- **Name:** Divyadrishti (दिव्यदृष्टि — "Divine Sight")
- **Tagline:** Vedic Astrology
- **Eyebrow:** "Jyotish Vidya · Since the Vedas"
- **Tone:** Reverent, traditional, honest. Never fear-led. "The truth, gently told."
- **Audience:** India-based seekers, INR ₹ currency
- **Astrologer:** Acharya Vivek Shastri — 18+ years, 40k charts read, 4.9★ across 6,200 reviews

---

## 2. DESIGN TOKENS

### Colors
```
cream:       #fff7ec    (page background)
cream2:      #fdf2e1    (section alternate bg)
card:        #fffaf2    (card/panel bg)
ink:         #4a1a08    (primary text)
ink2:        #5a2e1c    (secondary text)
muted:       #8b5e3c    (body copy, descriptions)
muted2:      #a87d59    (tertiary, hints)
line:        #ecd9bf    (light borders)
line-strong: #e0c39a    (stronger borders, inputs)
gold-lt:     #ffc881    (light gold — hero text, accents)
gold:        #c89247    (logo strokes, mid-gold)
amber:       #b4690e    (primary accent — buttons, links, badges)
amber-br:    #e59a2e    (star ratings)
hero1:       #3a1306    (dark backgrounds — hero, footer, drawer)
hero2:       #5a2e1c    (dark secondary)
```

### Gold Gradient (used on solid buttons, CTA bands, active states)
```css
background: linear-gradient(160deg, #ffc881 6%, #b4690e 45%, #b4690e 60%, #ffc881 95%);
```

### Fonts
```
Display: "Cinzel", serif — weights 500, 600, 700
  Used for: headings, nav links, buttons, labels, prices, eyebrows
  Letter-spacing: 0.03em on headings, 0.08–0.3em on labels/eyebrows

Body: "Cormorant Garamond", serif — weights 400, 500, 600 + italic 400, 500
  Used for: body text, descriptions, form inputs, hero subtitles
  Base size: 19px, line-height: 1.6
```

### Shadows
```
sm:  0 4px 16px rgba(90,46,28,0.06)
md:  0 18px 40px rgba(90,46,28,0.14)
lg:  0 30px 70px rgba(58,19,6,0.28)
```

### Radii
```
Cards/panels: 8px
Large panels: 12px
Hero/banner:  14px
Buttons:      3px
Inputs:       6px
Tags/pills:   20px
```

### Page Background
```css
background-color: #fff7ec;
background-image:
  radial-gradient(ellipse 70% 40% at 90% 0%, rgba(229,154,46,0.16), transparent 55%),
  radial-gradient(ellipse 55% 45% at 0% 35%, rgba(180,105,14,0.08), transparent 55%);
```

---

## 3. COMPONENT PATTERNS

### Eyebrow
Cinzel, 12px, letter-spacing 0.3em, uppercase, amber color. Used above every section heading.

### Section Heading
```
<eyebrow>Label</eyebrow>
<h2> — Cinzel 600, clamp(30px, 4.5vw, 48px), ink color
<p> — Cormorant Garamond, 20px, muted color, max-width 680px centered
```

### Button Variants
```
Default:  border 1.5px amber, Cinzel 13px uppercase tracking-widest, transparent bg
          Hover: amber bg, cream text
Solid:    gold gradient bg, hero1 text, shadow, no border
          Hover: translateY(-2px), deeper shadow
Light:    border gold-lt, gold-lt text (for dark backgrounds)
          Hover: gold-lt bg, hero1 text
Small:    padding 9px 16px, font-size 11px
```

### Card Pattern (.svc class)
```
card bg, 1px line border, 8px radius, padding 34px 28px
Top gold gradient bar (3px) appears on hover
Hover: translateY(-6px), stronger border, md shadow
Contains: icon box (54px, rounded 10px, warm gradient bg) → h3 → p → footer with price + action
```

### Product Card Pattern (.prod class)
```
card bg, 1px line border, 8px radius, overflow hidden
Thumb area: 170px tall, centered SVG, radial gradient tinted with product color
Optional tag badge top-left (hero1 bg, gold-lt text, 3px radius)
Body: planet label (eyebrow style), h4 name, description, star rating, price + add button
Hover: translateY(-5px), md shadow
```

### Form Fields
```
Label: Cinzel 12px, tracking 0.14em, uppercase, muted color
Input: #fffdf8 bg, 1.5px line-strong border, 6px radius, Cormorant Garamond 18px
Focus: amber border, 3px amber glow (12% opacity)
Error: #c0392b border, red glow, error message below in italic 14px
```

### Radio Cards (for booking mode, payment method)
```
1.5px line-strong border, #fffdf8 bg, 8px radius, padding 16px 18px
Left: dot indicator (20px circle, 2px border)
Selected: amber border, warm gradient bg, dot fills with amber circle
Contains: title (Cinzel 16px) + description (15px muted)
```

### Page Banner (interior pages)
```
Margin: 22px from edges, 14px radius, overflow hidden
Background: radial-gradient(ellipse 80% 120% at 50% 0%, #6b3a1e, #3a1306)
Starfield: absolute positioned random dots with twinkle animation (0.5–2.5px, 4s cycle)
Optional mandala: SVG circles + petal ellipses, 12% opacity, 120s rotation
Content: centered eyebrow (gold-lt) + h1 (cream) + subtitle (20px, #ecd0b0)
Padding: 64px top, 70px bottom
```

### Hero (home page only)
Same as page banner but: padding 96px/104px, larger heading clamp(40px,7vw,80px), trust stats row, two CTA buttons.

### Stepper (booking/checkout flows)
```
Horizontal flex, centered, max-width 760px
Each step: 42px circle (Cinzel, bold) + label (13px uppercase)
Connected by 2px bars (line-strong color)
States: upcoming (muted border/text), active (gold gradient bg, amber border), done (amber bg, white checkmark)
```

### Cart Drawer
```
Fixed right, 400px wide, cream bg, 2px amber left border
Slides in with cubic-bezier(0.4, 0, 0.1, 1) 0.4s
Overlay: hero1 at 50% opacity + backdrop-blur 4px
Items: name, planet, qty ±, line price
Footer: total + "View Cart & Checkout" button
```

### CTA Band
```
Gold gradient bg, 14px radius, padding 72px 30px, margin 0 28px
Eyebrow: hero2 color
H2 + p: hero1 color
Button: hero1 border/text, hover fills hero1 with gold-lt text
```

### Breadcrumb
Cinzel 12px, tracking 0.1em, uppercase, muted color. Links hover amber. Current item in amber. Separator: "/" in line-strong.

### Footer
```
hero1 bg, #e4c4a0 text, padding 62px top 36px bottom
4-column grid: brand (1.4fr), 3 link columns (1fr each)
Column headers: Cinzel 13px, tracking 0.14em, gold-lt
Links: #cda077, hover gold-lt, 16px, block display
Copyright: centered, #a87d59, 14px, top border at 18% opacity
```

### Placeholder Images
```
Hatched pattern: repeating-linear-gradient(45deg, #f6dcb6 11px, #fbe8c9 22px)
1px line-strong border, 10px radius
Centered label via ::after pseudo (data-label attribute)
Dark variant: #4a2615/#5a2e1c stripes, gold-lt label
```

### Toast
Fixed bottom-center, hero1 bg, gold-lt text, 8px radius, Cinzel 15px. Slides up with cubic-bezier, auto-hides after 2.2s.

---

## 4. LOGO SVG

```svg
<svg viewBox="0 0 64 64">
  <circle cx="32" cy="32" r="30" fill="none" stroke="#c89247" stroke-width="1.6"/>
  <!-- 8 tick marks at compass points -->
  <g stroke="#c89247" stroke-width="1.3">
    <line x1="32" y1="2" x2="32" y2="10"/>
    <line x1="32" y1="54" x2="32" y2="62"/>
    <line x1="2" y1="32" x2="10" y2="32"/>
    <line x1="54" y1="32" x2="62" y2="32"/>
    <line x1="11" y1="11" x2="17" y2="17"/>
    <line x1="47" y1="47" x2="53" y2="53"/>
    <line x1="53" y1="11" x2="47" y2="17"/>
    <line x1="17" y1="47" x2="11" y2="53"/>
  </g>
  <!-- Eye shape -->
  <path d="M14 32 Q32 18 50 32 Q32 46 14 32 Z" fill="none" stroke="#b4690e" stroke-width="1.6"/>
  <!-- Iris -->
  <circle cx="32" cy="32" r="6.5" fill="#b4690e" stroke="#ffc881" stroke-width="1.2"/>
  <!-- Pupil -->
  <circle cx="32" cy="32" r="2.2" fill="#fff7ec"/>
</svg>
```

---

## 5. NAVIGATION STRUCTURE

```
Header nav links:
  Consult      → /consultations
  Free Kundli  → /kundli
  Learn        → /learn
  Gemstones    → /shop/gemstones
  Rudraksha    → /shop/rudraksha

Header actions:
  Cart button  → opens drawer (links to /cart)
  Book Consultation → /consultations (solid button)

Footer links:
  Consult column:    All Consultations, Kundli Reading, Kundli Milan, Gemstone
  Explore column:    Free Kundli, Learn Vedic Chart, Gemstones, Rudraksha
  Company column:    About, Contact, Cart, Shipping
```

---

## 6. PAGE-BY-PAGE CONTENT

### HOME (/)
```
Hero:
  eyebrow: "Jyotish Vidya · Since the Vedas"
  h1: "Read the language of the *stars*" (* = italic Cormorant + gold gradient)
  subtitle: "Authentic Vedic astrology rooted in the sidereal sky. Decode your janam kundli, find your gemstone, and walk your dharma with clarity."
  CTA1: "Generate Free Kundli" (solid) → /kundli
  CTA2: "Talk to an Astrologer" (light) → /consultations
  Stats: 18+ Years of practice | 40k Charts read | 4.9★ Across 6,200 reviews

Panchang section:
  eyebrow: "Aaj ka Panchang"
  h2: "Today in the sidereal sky"
  5 columns: Tithi, Vara, Nakshatra, Yoga, Rahu Kaal (seeded from current date)

Services section:
  eyebrow: "Consultations"
  h2: "Guidance for every juncture"
  subtitle: "Every session is a one-to-one reading of your birth chart, never a script. Choose what weighs on you."
  Grid of 6 service cards → link "View all consultations →"

Kundli tool section:
  eyebrow: "Free Tool"
  h2: "Generate your Janam Kundli"
  subtitle: "Enter your birth details and we cast your sidereal Lagna chart instantly, in the North Indian style."

Chart explainer section:
  eyebrow: "The Vedic Chart"
  h2: "What your kundli actually shows"
  Paragraph + 5 items: Lagna, 12 Bhavas, 9 Grahas, 27 Nakshatras, Vimshottari Dasha
  CTA: "Learn to read your chart →" → /learn

Zodiac strip:
  eyebrow: "Rashifal"
  h2: "Your sign today"
  subtitle: "A daily glance. For the real story, read your whole chart."
  12 sign cards with daily vibes

Shop preview:
  eyebrow: "The Store"
  h2: "Energised gemstones & rudraksha"
  subtitle: "Lab-certified, abhimantrit before dispatch. Each piece linked to the graha it strengthens."
  4 products: Yellow Sapphire, Ruby, Panch Mukhi, Ek Mukhi

Testimonials:
  eyebrow: "In their words"
  h2: "Trusted across generations"
  1. "He read my dasha to the month. The career shift he predicted for 2024 happened almost on cue." — Rohan M., Pune
  2. "Our kundli milan session was honest, not sugar-coated. The remedies brought real calm to the family." — Sneha & Arjun, Delhi
  3. "The yellow sapphire he recommended came certified, and I felt the difference within weeks." — Lakshmi V., Chennai

About:
  eyebrow: "The Astrologer"
  h2: "Acharya Vivek Shastri"
  p1: "A third-generation jyotishi trained in the Parashari tradition, Acharya Vivek has spent eighteen years reading charts with one rule: the truth, gently told."
  p2: "His practice blends classical texts, the Brihat Parashara Hora Shastra and Phaladeepika, with a grounded, practical voice. No fear, no upselling, only clarity and a path forward."
  Portrait: placeholder

CTA band:
  eyebrow: "Begin today"
  h2: "Your chart is already written"
  subtitle: "Let us help you read it. Book a private consultation with Acharya Vivek."
  CTA: "Book your reading" → /consultations
```

### CONSULTATIONS (/consultations)
```
Banner:
  eyebrow: "Consultations"
  h1: "Guidance for every *juncture*"
  subtitle: "One-to-one readings of your own birth chart with Acharya Vivek — never a script, never fear-led. Choose what weighs on you."

Breadcrumb: Home / Consultations
Services grid: all 6 service cards with tag badges

How it works:
  eyebrow: "How it works"
  h2: "From booking to clarity"
  3 cards:
    1. "Pick & book" — Choose a consultation, select a date and time that suits you, and share your birth details.
    2. "The reading" — Meet Acharya Vivek by call, video or in person. He reads your chart live and answers your questions.
    3. "Your remedies" — You leave with a recording, a written summary and a short, practical list of remedies — nothing more than you need.

FAQ:
  eyebrow: "Before you book"
  h2: "Common questions"
  Q1: "Do I need my exact birth time?" — Yes, as precise as possible. The Lagna shifts roughly every two hours...
  Q2: "Online or in person?" — Most readings happen over a video or phone call and are recorded...
  Q3: "What language is the reading in?" — Hindi or English, whichever you're comfortable with.
  Q4: "Will you tell me only good things?" — No. Acharya Vivek's one rule is the truth, gently told...

CTA band:
  eyebrow: "Not sure which to choose?"
  h2: "Start with a Janam Kundli reading"
  subtitle: "The full birth-chart session is the foundation. Everything else builds on it."
```

### SERVICE DETAIL (/service/[slug])
```
Breadcrumb: Home / Consultations / {Service Name}

Service header (two-column):
  Left: icon + tag, h1 name, price/duration, long description, "What's included" checklist
  Right: placeholder image + testimonial quote

Booking flow (3 steps):
  Step 1 — Date & Time:
    h3: "Choose a date"
    subtitle: "Acharya Vivek reads Monday–Saturday. Pick a day in the next two weeks."
    14-day grid (Sundays off), 8 time slots (09:30–18:00 IST, some deterministically booked)

  Step 2 — Your Details:
    h3: "Your details"
    subtitle: "So we can prepare your chart and send the meeting link."
    Fields: name, phone, email, DOB, time of birth, city, meeting mode (Video/Phone/In-person), concern textarea

  Step 3 — Confirmed:
    Seal checkmark, "Your sitting is reserved", date/time, booking ref, confirmation details

  Right sidebar: Booking summary (service, duration, date, time, mode, total)
```

### FREE KUNDLI (/kundli)
```
Banner:
  eyebrow: "Free Tool"
  h1: "Your *Janam Kundli*, cast instantly"
  subtitle: "Enter your birth details and we draw your sidereal Lagna chart in the North Indian style — Lagna, Moon, Sun and all nine grahas."

Full kundli tool (same as home but bigger)

Placements section (after generation):
  eyebrow: "Your placements"
  h2: "Where the grahas fell"
  3-column grid: each graha card shows rashi, degree, nakshatra

Explainer:
  eyebrow: "Sidereal vs. Western"
  h2: "Why your Vedic sign may surprise you"
  Two paragraphs about tropical vs sidereal + Lahiri ayanamsa
```

### LEARN (/learn)
```
Banner:
  eyebrow: "The Vedic Chart"
  h1: "Learn to read your *kundli*"

"Five layers, one map" — two-column with list + chart SVG

"The grammar of a chart" — 6 cards:
  1. Lagna · Ascendant
  2. Bhavas · The Houses
  3. Grahas · The Planets
  4. Nakshatras · Lunar Mansions
  5. Vimshottari Dasha
  6. Yogas · Combinations

The 12 Bhavas — 3-column, 12 cards:
  1·Tanu: Self, body, vitality
  2·Dhana: Wealth, family, speech
  3·Sahaja: Courage, siblings, effort
  4·Sukha: Home, mother, comfort
  5·Putra: Intellect, children, romance
  6·Ari: Debt, disease, enemies
  7·Yuvati: Marriage, partnership
  8·Randhra: Longevity, transformation
  9·Dharma: Fortune, father, guru
  10·Karma: Career, status
  11·Labha: Gains, networks
  12·Vyaya: Loss, expense, moksha

The 9 Grahas — 3-column, 9 cards:
  ☉ Sun·Surya: Soul, father, authority
  ☽ Moon·Chandra: Mind, mother, emotion
  ♂ Mars·Mangal: Energy, courage, conflict
  ☿ Mercury·Budh: Intellect, speech, trade
  ♃ Jupiter·Guru: Wisdom, fortune, children
  ♀ Venus·Shukra: Love, art, luxury
  ♄ Saturn·Shani: Discipline, karma, longevity
  ☊ Rahu: Ambition, obsession, foreign
  ☋ Ketu: Detachment, intuition, spiritual

Glossary: Ayanamsa, Rashi, Dosha, Dasha/Antardasha, Muhurat
```

### GEMSTONES (/shop/gemstones)
```
Banner:
  eyebrow: "The Store · Navratna"
  h1: "Energised *gemstones*"
  subtitle: "Lab-certified, abhimantrit before dispatch. Each stone linked to the graha it strengthens — never wear one blind."

Filters: Planet, Benefit, Price (Any / Under ₹10k / ₹10k-30k / Above ₹30k)
Sort: Recommended, Price Low-High, Price High-Low, Top rated

Assurance cards:
  1. Lab-certified — government-approved gemological certificate
  2. Abhimantrit — energised with beej mantra and puja
  3. Not sure which? — take the gemstone consultation first
```

### RUDRAKSHA (/shop/rudraksha)
```
Banner:
  eyebrow: "The Store · Rudraksha"
  h1: "Sacred *rudraksha*"
  subtitle: "The tears of Shiva. Genuine Nepali and Java beads, each face — mukhi — carrying its own deity and blessing."

Filters: Mukhi (face), Benefit, Price (Any / Under ₹2k / ₹2k-5k / Above ₹5k)

Assurance cards:
  1. X-ray verified — genuine mukhi count
  2. Pran-pratishtha — consecrated with mantra
  3. How to wear — care & wearing guide included
```

### CART & CHECKOUT (/cart)
```
Breadcrumb: Home / Cart & Checkout
4-step stepper: Cart → Address → Payment → Confirmed

Step 1 — Cart:
  Item rows: thumbnail SVG, name, planet, qty ±, line price, remove
  Shipping: free above ₹5,000, else ₹120

Step 2 — Address:
  Fields: name, phone, email, address, city, state, PIN (6 digits)

Step 3 — Payment:
  Radio cards: UPI (ID input) / Card (number, expiry, CVV) / COD (note)
  "Prototype checkout — no real charge is made."

Step 4 — Confirmed:
  "Order confirmed" + ref + "energised pieces are being prepared and abhimantrit before dispatch" + 4–7 days delivery
```

### CONTACT (/contact)
```
Banner:
  eyebrow: "Get in touch"
  h1: "Speak with *us*"
  subtitle: "Questions about a reading, an order, or just curious? We respond within one working day."

Two-column:
  Left — Form: name, email, phone (optional), subject dropdown, message. Success state.
  Right — Info cards:
    Phone: +91 99XX XXX XXX (Mon–Sat 9:30 AM – 6:00 PM IST)
    Email: consult@divyadrishti.in (within 24 hours)
    Varanasi study: by appointment only
    Map placeholder

FAQ:
  1. Rescheduling — 24 hours notice, free
  2. International shipping — yes, 7–12 business days
  3. Payment security — PCI-compliant gateway
  4. Refunds — 24hr for consultations, 7 days for products
```

---

## 7. DATA

### Services (6 total)
```
1. janam-kundli | Janam Kundli Reading | ₹1,500 | 45 min | "Most booked"
   Short: A full birth-chart analysis: lagna, planetary placements, yogas and the dashas shaping your timeline.
   Includes: Lagna & Moon-sign analysis, All 9 graha placements & strengths, Active & upcoming Vimshottari dashas, Key yogas and what they mean for you, Practical prioritised remedies, Recording of the session

2. kundli-milan | Kundli Milan (Match) | ₹2,100 | 60 min | "For families"
   Short: Ashtakoot Guna Milan across 36 points, plus Mangal dosha and remedies for a marriage that holds.
   Includes: Full Ashtakoot 36-guna scoring, Mangal/Manglik dosha check for both, Nadi & Bhakoot dosha analysis, Longevity & progeny indications, Remedies where scores fall short, Written compatibility report

3. career-finance | Career & Finance | ₹1,800 | 45 min | (no tag)
   Short: The 10th house, dasha timing and transits read together to time your next big move.
   Includes: 10th & 11th house analysis, Best windows for a career move, Business vs. service indications, Saturn & Jupiter transit timing, Wealth yogas in your chart, Remedies to strengthen career grahas

4. gemstone | Gemstone Recommendation | ₹1,200 | 30 min | (no tag)
   Short: Which navratna strengthens your weak grahas, the right weight, metal, finger and muhurat to wear it.
   Includes: Analysis of weak & benefic grahas, Primary & alternate gemstone, Exact carat weight & metal, Finger & day to wear, Energising muhurat & mantra, Link to certified stones in our store

5. vastu | Vastu Consultation | ₹3,500 | On-site | "On-site"
   Short: Align home or workplace with the five elements and directional energies for flow and prosperity.
   Includes: Floor-plan & direction assessment, Room-by-room corrections, Entrance kitchen & bedroom focus, Element-balancing remedies, Non-structural fixes prioritised, Follow-up after changes

6. muhurat | Muhurat & Remedies | ₹900 | 30 min | (no tag)
   Short: Auspicious timing for weddings, business and travel, with mantra and ritual remedies for doshas.
   Includes: Muhurat for your specific event, Panchang & chart cross-check, Choghadiya & hora guidance, Mantra & ritual remedies, Items & sankalp checklist, Backup dates if the first slips
```

### Gemstones (12 total)
```
Format: [planet, name, desc, price, color, sign, benefit, rating]

["Sun · Surya",     "Ruby (Manik)",       "Confidence, authority, vitality.",    18500, "#c0263a", "Leo",         "Authority",   5]
["Moon · Chandra",  "Pearl (Moti)",        "Calm, emotional balance, intuition.",  6200, "#d8d2c4", "Cancer",      "Calm",        4]
["Mars · Mangal",   "Red Coral (Moonga)",  "Courage, drive, protection.",          4800, "#d1402a", "Aries",       "Courage",     5]
["Mercury · Budh",  "Emerald (Panna)",     "Intellect, speech, commerce.",        22000, "#1f8a5a", "Gemini",      "Intellect",   5]
["Jupiter · Guru",  "Yellow Sapphire (Pukhraj)", "Wisdom, fortune, marriage.",    26500, "#e0b53a", "Sagittarius", "Fortune",     5]
["Venus · Shukra",  "Diamond (Heera)",     "Love, luxury, artistry.",             48000, "#cdbfae", "Libra",       "Love",        4]
["Saturn · Shani",  "Blue Sapphire (Neelam)", "Discipline, swift karma.",         31000, "#2a3f8a", "Capricorn",   "Discipline",  5]
["Rahu",            "Hessonite (Gomed)",   "Clarity through confusion.",            5400, "#a8642a", "—",           "Clarity",     4]
["Ketu",            "Cat's Eye (Lehsunia)","Protection, detachment, focus.",        5900, "#8a7a3a", "—",           "Protection",  4]
["Sun · Surya",     "Star Ruby",           "Vitality with a celestial asterism.",  27000, "#a81e30", "Leo",         "Authority",   5]
["Moon · Chandra",  "South Sea Pearl",     "Premium lustre for emotional poise.",  14500, "#e8e2d4", "Cancer",      "Calm",        5]
["Jupiter · Guru",  "Ceylon Pukhraj",      "Top-grade Sri Lankan yellow sapphire.",39000, "#e6bd45", "Sagittarius", "Fortune",     5]
```

### Rudraksha (12 total)
```
Format: [face/planet, name, desc, price, color, mukhi, benefit, rating]

["1 Mukhi · Sun",      "Ek Mukhi",        "Shiva himself. Focus and liberation.",      15000, "#8a5a2a", "1 Mukhi",  "Focus",      5]
["2 Mukhi · Moon",     "Do Mukhi",        "Ardhanarishvara. Harmony in relationships.", 1800, "#9a6a3a", "2 Mukhi",  "Harmony",    4]
["3 Mukhi · Mars",     "Teen Mukhi",      "Agni. Releases past guilt, raises energy.",  1400, "#7a4a22", "3 Mukhi",  "Energy",     4]
["5 Mukhi · Jupiter",  "Panch Mukhi",     "Kalagni Rudra. Health and peace.",            600, "#8a5a2a", "5 Mukhi",  "Peace",      5]
["6 Mukhi · Venus",    "Chhah Mukhi",     "Kartikeya. Willpower and charm.",            1600, "#9a6a3a", "6 Mukhi",  "Charm",      4]
["7 Mukhi · Saturn",   "Saat Mukhi",      "Mahalakshmi. Wealth, relief from Shani.",    2200, "#7a4a22", "7 Mukhi",  "Wealth",     5]
["8 Mukhi · Rahu",     "Aath Mukhi",      "Ganesha. Removes obstacles.",                2600, "#8a5a2a", "8 Mukhi",  "Obstacles",  4]
["Gauri Shankar",      "Joined Bead",     "Shiva-Parvati union. Marital bliss.",        3200, "#9a6a3a", "Joined",   "Harmony",    5]
["9 Mukhi · Ketu",     "Nau Mukhi",       "Durga. Courage and fearlessness.",           2900, "#7a4a22", "9 Mukhi",  "Courage",    4]
["11 Mukhi · Hanuman", "Gyarah Mukhi",    "Hanuman. Wisdom and protection.",            4200, "#8a5a2a", "11 Mukhi", "Protection", 5]
["14 Mukhi · Shani",   "Chaudah Mukhi",   "Devamani. Sixth sense, divine grace.",       9800, "#6a4020", "14 Mukhi", "Intuition",  5]
["Mala · 108+1",       "Panch Mukhi Mala","108-bead japa mala for daily sadhana.",      2400, "#8a5a2a", "5 Mukhi",  "Peace",      5]
```

### Cities (14 total)
```
[label, lat, lon, tz_offset_hours]
Mumbai IN      19.0760   72.8777   5.5
Delhi IN       28.6139   77.2090   5.5
Bengaluru IN   12.9716   77.5946   5.5
Kolkata IN     22.5726   88.3639   5.5
Chennai IN     13.0827   80.2707   5.5
Pune IN        18.5204   73.8567   5.5
Hyderabad IN   17.3850   78.4867   5.5
Jaipur IN      26.9124   75.7873   5.5
Lucknow IN     26.8467   80.9462   5.5
Varanasi IN    25.3176   82.9739   5.5
Ahmedabad IN   23.0225   72.5714   5.5
London UK      51.5074   -0.1278   0
New York US    40.7128  -74.0060  -5
Dubai AE       25.2048   55.2708   4
```

### Zodiac Signs
```
♈ Aries       Mar 21 – Apr 19   "A door opens — walk through it."
♉ Taurus      Apr 20 – May 20   "Patience is rewarded today."
♊ Gemini      May 21 – Jun 20   "Speak less, observe more."
♋ Cancer      Jun 21 – Jul 22   "Tend to home and heart."
♌ Leo         Jul 23 – Aug 22   "Your warmth draws allies."
♍ Virgo       Aug 23 – Sep 22   "Detail work pays off now."
♎ Libra       Sep 23 – Oct 22   "Seek balance, avoid extremes."
♏ Scorpio     Oct 23 – Nov 21   "Trust a deep instinct."
♐ Sagittarius Nov 22 – Dec 21   "Adventure favours you."
♑ Capricorn   Dec 22 – Jan 19   "Steady effort builds."
♒ Aquarius    Jan 20 – Feb 18   "An idea finds its people."
♓ Pisces      Feb 19 – Mar 20   "Rest, dream, then act."
```

### Panchang Data Arrays (seed from current date)
```
Tithi: Pratipada, Dwitiya, Tritiya, Chaturthi, Panchami, Shashthi, Saptami, Ashtami, Navami, Dashami, Ekadashi, Dwadashi, Trayodashi, Chaturdashi, Purnima
Vara: Ravivara, Somavara, Mangalavara, Budhavara, Guruvara, Shukravara, Shanivara
Yoga: Vishkambha, Priti, Ayushman, Saubhagya, Shobhana, Atiganda, Sukarma, Dhriti, Shula, Ganda
Nakshatra: use the 27-nakshatra array from the kundli engine
Rahu Kaal: "04:30–06:00" (placeholder)
```

---

## 8. KUNDLI ENGINE SPEC

Sidereal (Lahiri ayanamsa) Lagna + Navagraha calculator. North Indian diamond chart.

Key formulas:
- Julian day: standard Gregorian→JD conversion
- Ayanamsa: 23.853 + 0.013972 × ((JD - 2451545) / 365.25)
- Sun longitude: mean longitude + equation of center (1.915 sin M + 0.020 sin 2M)
- Moon longitude: Brown's truncated series (6 main terms)
- Outer planets: Keplerian orbital elements from JPL (Mercury through Saturn), heliocentric→geocentric conversion
- Rahu: 125.0445 - 0.0529539 × n (mean node)
- Ketu: Rahu + 180°
- Ascendant: from RAMC + latitude + obliquity

Output: sidereal longitudes for all 10 points, house assignments (Lagna = house 1), rashi names (Mesha through Meena), nakshatra names (27).

Chart rendering: 320×320 SVG, diamond grid (North Indian style), house numbers + planet abbreviations (La, Su, Mo, Ma, Me, Ju, Ve, Sa, Ra, Ke).

---

## 9. RESPONSIVE DESIGN — FULL SPEC

The site must be fully responsive from 1440px desktop down to 320px mobile. Use Tailwind responsive prefixes (sm:, md:, lg:, xl:). Here is every breakpoint with every change:

### ≤1040px (hide desktop nav)
```
Header:
  - Hide center nav links
  - Show hamburger menu button (46px square, line-strong border, 3-line icon)
  - "Book Consultation" button → hide text, keep as icon-only or hide entirely
  - Mobile nav: full-width dropdown below header, fixed position, cream bg, shadow-md
  - Each link: full width, padding 13px 0, bottom border, Cinzel 14px
```

### ≤980px (layout collapse)
```
Shop pages:
  - Shop layout: 248px sidebar + grid → single column (filters above grid)
  - Filters sidebar: position static (not sticky), full width
  - Consider: collapsible filter panel with "Filters" toggle button

Booking/checkout:
  - book-grid / checkout layout → single column
  - Summary sidebar → position static, full width, not sticky
  - Summary moves below the step content
```

### ≤900px (major grid collapse)
```
Grids → single column:
  - Service cards grid (3 col → 1 col)
  - Testimonial quotes grid (3 col → 1 col)
  - Zodiac strip (6 col → 3 col)
  - "How it works" cards (3 col → 1 col)
  - Assurance cards (3 col → 1 col)

Product grid:
  - 4 col → 2 col

Two-column layouts → stack:
  - Kundli tool (form | output → stacked, output below form)
  - Chart explainer (text | image → stacked)
  - About section (portrait | bio → stacked, portrait above)
  - Contact page (form | info → stacked)

Panchang:
  - 5 col → 2 col (last item spans full width)

Hero/banner:
  - Side margins: 22px → 14px
  - Padding reduces: hero 96px/104px → 60px/70px

Stepper:
  - Step labels hidden (only numbered circles + bars visible)

Forms:
  - .frow (2-col) → 1 col stack
  - .frow.three (3-col) → 1 col stack
  - Radio cards row (3 col) → 1 col stack

Footer:
  - 4-col grid → 2 col grid

Time slots:
  - 4 col → 3 col

Day picker:
  - 7 col → 4 col
```

### ≤640px (tablet-small / large phone)
```
Product grid:
  - 2 col → 2 col (smaller gap: 12px)

Zodiac strip:
  - 3 col → 2 col

Footer:
  - 2 col → 1 col stack

Houses/grahas grid (learn page):
  - 3 col → 2 col

Placement grid (kundli page):
  - 3 col → 2 col

Service includes list:
  - 2 col → 1 col

Hero CTA buttons:
  - Row → stack vertically, full width

Trust stats:
  - Gap reduces: 60px → 30px
```

### ≤480px (phone)
```
Typography scaling:
  - Hero h1: clamp drops to ~32px minimum
  - Section h2: clamp drops to ~26px minimum
  - Body text: 17px (from 19px)
  - Banner subtitle: 18px (from 21px)

Layout:
  - .wrap padding: 28px → 18px
  - Section padding: 84px → 54px
  - Hero/banner padding: 60px → 44px top, 50px bottom
  - Banner margin: 14px → 10px
  - CTA band padding: 72px → 44px

Product grid:
  - 2 col → 1 col (full width cards)

Zodiac strip:
  - 2 col → 2 col (smaller, tighter)

Panchang:
  - 2 col → 1 col

Day picker:
  - 4 col → 3 col (with horizontal scroll if needed)

Time slots:
  - 3 col → 2 col

Cart drawer:
  - 400px → 100vw (full screen width)

Header:
  - Logo text "DIVYADRISHTI" font-size: 22px → 18px
  - "Vedic Astrology" subtitle may hide
  - Cart button + hamburger only in actions

Buttons:
  - .btn padding: 13px 24px → 12px 18px
  - Full-width buttons on mobile where appropriate (.btn.block)

Cards:
  - Card padding: 34px 28px → 24px 18px

Cart rows:
  - 3-column (thumb | info | price) → thumb shrinks to 72px
  - Or stack: thumb + info on top row, price + actions below

Confirm/success cards:
  - Padding: 56px 44px → 36px 22px

Radio cards:
  - Reduce padding: 16px 18px → 14px 14px
```

### ≤360px (small phone — iPhone SE, older Android)
```
  - Product grid: definitely 1 col
  - Logo icon may shrink to 36px
  - Brand name font: 16px
  - All multi-col grids: 1 col
  - Day picker: 3 col, cells smaller (padding 8px 2px)
  - Time slots: 2 col
  - Stepper: circles shrink to 34px, bars shrink
```

### Mobile-specific interactions
```
Header mobile nav:
  - Hamburger toggles a dropdown panel (not a separate page)
  - Panel: fixed below header (top: 78px), full width, cream bg, shadow-md
  - Links stack vertically, each with bottom border
  - Includes: all 5 nav links + Cart + Contact
  - Tapping a link closes the nav

Cart drawer on mobile:
  - Full viewport width (not 400px)
  - Overlay still covers entire screen

Touch targets:
  - All clickable elements ≥ 44px tall
  - Filter checkboxes: 17px checkbox + label padding = 44px hit area
  - Day picker cells: min 44px
  - Time slot cells: min 44px
  - Qty +/- buttons: min 44px

Scroll behavior:
  - When drawer/mobile-nav is open, body scroll should be locked (overflow: hidden on body)

Forms on mobile:
  - Inputs should use appropriate input types: type="tel" for phone, type="email" for email, type="date" for date
  - This triggers the right mobile keyboard
  - Font size on inputs ≥ 16px to prevent iOS zoom on focus
```

### Tailwind implementation approach
```
Use mobile-first responsive design:
  - Write mobile styles as the default
  - Use sm: (640px), md: (768px), lg: (1024px), xl: (1280px) for larger screens
  
Example patterns:
  Grid columns:     grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
  Two-col layout:   flex flex-col lg:flex-row  OR  grid grid-cols-1 lg:grid-cols-2
  Padding:          px-4 sm:px-6 lg:px-7
  Section padding:  py-14 lg:py-20
  Text sizes:       text-2xl sm:text-3xl lg:text-5xl
  Hero margin:      mx-2.5 sm:mx-3.5 lg:mx-5
  Hiding nav:       hidden lg:flex (for desktop links)
  Showing hamburger: lg:hidden (for mobile toggle)
```

### Verification checklist
11. Test responsive layout at 375px (iPhone), 768px (iPad), and 1440px (desktop) for EVERY page
12. Verify no horizontal scrollbar appears at any width
13. Verify all touch targets are ≥ 44px on mobile
14. Verify mobile nav opens/closes properly and locks body scroll
15. Verify cart drawer is full-width on mobile
16. Verify forms don't trigger iOS zoom (input font-size ≥ 16px)

---

## 10. INTERACTION SPECS

### Cart
- Persists to localStorage key "dd_cart"
- Cart badge count updates on every page
- Adding item opens drawer + shows toast
- Drawer shows items with qty ±, total, checkout link

### Booking Flow
- 3-step stepper with back/forward navigation
- Date picker: next 14 days, Sundays disabled
- Time slots: 09:30, 10:30, 11:30, 12:30, 15:00, 16:00, 17:00, 18:00
- Some slots deterministically "booked" based on day index
- Form validation: name required, phone ≥7 digits, email regex, all fields
- Meeting mode: Video call / Phone call / In person (radio cards)
- Confirmation generates random ref: "DD-" + 5 random alphanumeric chars

### Checkout Flow
- 4-step stepper
- Shipping: free above ₹5,000, else ₹120
- Address validation: name, phone, email, address, city, state, PIN (6 digits)
- Payment: UPI / Card / COD (radio cards, prototype only)
- Confirmation clears cart, shows order ref

### Shop Filters
- Checkboxes for planet/mukhi and benefit
- Radio for price range
- Sort dropdown: Recommended, Price low→high, high→low, Top rated
- Real-time filtering, count text "Showing X of Y"
- "Clear all" resets everything

### Contact Form
- Validation: name required, email regex, message required
- On success: hides form, shows success confirmation
- "Send another message" resets form

### Kundli Tool
- Default values: date 1996-08-15, time 07:30, city Varanasi
- Generates chart on page load
- After generation: shows placements grid (kundli page only)
```
