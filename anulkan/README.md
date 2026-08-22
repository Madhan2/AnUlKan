# AccessIndia - Inclusive & Accessible Digital Services Portal

> Built for **CodeFury 9.0** | Theme 2: Accessibility & Inclusive Technology

## 📌 Problem & Solution Summary (176 words)

Digital platforms across India are predominantly built for an "average" user, creating severe exclusion for millions facing low digital literacy, visual impairments, motor challenges, or language barriers. Routine online tasks—such as accessing essential services, understanding complex administrative language, and filling out lengthy forms—remain overwhelming and inaccessible, stripping individuals of their digital independence and dignity.

Our platform removes these digital barriers by transforming complex form-filling into an intuitive, accessible experience for every user, regardless of ability or background. To eliminate tedious manual typing, users can snap a photo of any identity document to automatically populate required fields offline. Built-in voice navigation and multilingual text-to-speech audio narration in local Indian languages guide users through every step seamlessly. To further enhance readability and comprehension, the platform features a single-tap ultra-high-contrast mode with adaptable text scaling, along with an inline plain-language translator that converts complex administrative jargon into clear, everyday terms. By prioritizing privacy, accessibility, and universal design, this solution empowers every individual to navigate digital services independently and with confidence.

---

## ⚡ Prompts Implemented

1. **Secret Weapon Challenge - Snap-to-Form Auto-Fill:** Client-side OCR using `Tesseract.js` reads identity documents locally without sending images to external servers.
2. **Feature Prompt A - Multilingual Audio Narration:** Browser-native Web Speech API reads forms and system statuses aloud in English, Hindi, Kannada, and Tamil.
3. **Feature Prompt B - Assistive High-Contrast & Font Scaling:** Global CSS overrides enable yellow-on-black high-contrast styling and root text magnification.
4. **Feature Prompt C - Plain Language Jargon Buster:** Replaces complex legal and administrative vocabulary with plain-language explanations.
5. **Mandatory AI Chatbot:** Floating voice/text assistant powered by Google Gemini API.

---

## 🛠️ Local Development & Deployment Guide

### Prerequisites
- Node.js v18 or higher installed locally.

### Installation Steps
```bash
# 1. Clone the repository
git clone [https://github.com/YourTeam/access-india.git](https://github.com/YourTeam/access-india.git)
cd access-india

# 2. Install dependencies
npm install

# 3. Create .env.local file
echo "GEMINI_API_KEY=your_gemini_key" > .env.local

# 4. Start local development server
npm run dev