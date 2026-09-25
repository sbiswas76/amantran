# 🕉️ गृहप्रवेश व वाढदिवस समारंभ | Digital Invitation Website

A luxury, mobile-first, responsive Marathi traditional digital invitation card website created for the **Griha Pravesh (Housewarming)** and **Birthday Celebration of Sajiri Rakesh Mulekar**.

---

## 🌟 Highlights & Features

- 📜 **Animated Royal Opening Screen**: Ornate envelope cover with sacred ॐ seal, chime sound, and "आमंत्रण उघडा" (Open Invitation) unfolding animation.
- 🪔 **Traditional Marathi & Indian Aesthetic**: Cream/ivory parchment background, royal maroon borders, gold filigree, toran garlands, and hanging brass diyas with realistic animated flames.
- ⏳ **Live Countdown Timer**: Real-time countdown to **03 October 2026** in `Asia/Kolkata` IST timezone with animated flip cards.
- 🎂 **Interactive Birthday Experience**: Dedicated section for **साजिरी राकेश मुळेकर** featuring an interactive candle blowout, celebratory flower & confetti burst, and a live blessing counter.
- 💌 **WhatsApp-Integrated RSVP**: 3 interactive options (*"मी नक्की येणार"*, *"कुटुंबासह येणार"*, *"यावेळी येणे शक्य नाही"*) generating instant pre-formatted WhatsApp RSVP messages to the host family.
- 🗺️ **Venue & Google Maps Navigation**: Direct "Get Directions" link to *Flat No. 301, Narayana Enclave, Wadi Dhaba, Nagpur*, one-click address copy, and map preview.
- 📸 **Photo Gallery & Lightbox**: Filterable tabs (*New Home*, *Vastu Pooja*, *Sajiri's Birthday*) with high-res modal previews.
- 🪈 **Festive Ambient Music**: Zero-dependency Web Audio API synthesizer playing auspicious Indian Shehnai & Tanpura Raag melodies (no broken audio links, explicit user start, state saved in localStorage).
- 🌸 **Live Falling Flower Petals**: 60fps HTML5 canvas particle shower (marigold & rose petals) with floating toggle control.
- 📅 **Add to Calendar**: One-click Google Calendar integration and downloadable `.ics` iCalendar file for Apple/Outlook/Android calendar.
- 📲 **WhatsApp Share & QR Code**: One-tap invitation sharing with formatted Marathi message and instant SVG QR Code scanner.
- 🌐 **Bilingual Support (मराठी / English Subtitles)**: Instant toggle for non-Marathi reading friends and family.

---

## 📁 Project Structure

```
d:/invitation/
├── index.html            # Main semantic HTML5 structure with Open Graph metadata
├── styles.css            # Complete design system, gold gradients, animations & responsive styling
├── script.js             # Interactive engine, Web Audio synth, canvas petals, countdown & RSVP
├── favicon.svg           # Auspicious golden Om & Kalash vector icon
├── README.md             # Project documentation and deployment guide
└── assets/
    └── images/
        ├── house_entrance.jpg   # Traditional Indian Griha Pravesh home entrance
        ├── birthday_cake.jpg    # Festive floral celebration cake
        ├── sajiri_portrait.jpg  # Joyful portrait of birthday girl Sajiri Mulekar
        └── vastu_pooja.jpg      # Sacred family Vastu Pooja & Havan ceremony
```

---

## 🚀 How to Run Locally

### Option 1: Direct File Open
Simply double-click `index.html` in your file explorer to open it in any modern browser (Chrome, Edge, Safari, Firefox).

### Option 2: Local HTTP Server (Recommended)
Using Python:
```bash
python -m http.server 5173 --directory d:/invitation
```
Then visit: `http://localhost:5173`

Using Node.js:
```bash
npx serve d:/invitation
```

---

## 🌐 How to Deploy on GitHub Pages (Free Hosting)

1. Create a new repository on GitHub (e.g., `invitation-mulekar`).
2. Push the files in this directory to the repository `main` branch.
3. In GitHub, go to **Settings** > **Pages**.
4. Under **Source**, select `Deploy from a branch` and choose the `main` branch with `/ (root)` folder.
5. Click **Save**. Your digital invitation website will be live in 1-2 minutes at:
   `https://<your-username>.github.io/invitation-mulekar/`

---

*॥ आपली उपस्थिती हाच आमच्यासाठी आनंदाचा क्षण ॥*  
*सादर निमंत्रक: मुळेकर परिवार, नागपूर*
