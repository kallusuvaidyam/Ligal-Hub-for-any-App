# Legal Hub — Centralized T&C & Privacy Policy

Ek centralized website jo aapke saare Flutter apps ka Terms & Conditions aur Privacy Policy serve karta hai. Sirf ek JSON file update karo — sab apps automatically latest content dekhenge.

## Folder Structure

```
legal_hub/
├── index.html        ← Main page (template)
├── policies.json     ← Saare apps ka data
└── README.md
```

## GitHub Pages Setup

### Step 1 — Repo banao
1. GitHub par naya repository banao (e.g. `legal-hub`)
2. Dono files upload karo: `index.html` aur `policies.json`

### Step 2 — Pages enable karo
1. Repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` → folder: `/ (root)`
4. **Save** karo

### Step 3 — URL milega
```
https://yourusername.github.io/legal-hub/
```

---

## Flutter App me Link Kaise Dein

```dart
// Apna app_id yahan define karo (har app me alag)
const String APP_ID = 'app_a';

const String LEGAL_BASE = 'https://yourusername.github.io/legal-hub/';

// T&C open karne ke liye
void openTerms() async {
  final url = Uri.parse('${LEGAL_BASE}?app=$APP_ID&type=tc');
  await launchUrl(url, mode: LaunchMode.externalApplication);
}

// Privacy Policy open karne ke liye
void openPrivacy() async {
  final url = Uri.parse('${LEGAL_BASE}?app=$APP_ID&type=privacy');
  await launchUrl(url, mode: LaunchMode.externalApplication);
}
```

---

## Naya App Add Karna

`policies.json` kholein aur nayi entry add karein:

```json
{
  "app_a": { ... },
  "app_b": { ... },
  "app_c": {
    "name": "My New App",
    "tagline": "Short description",
    "icon": "🎯",
    "color": "#FF6B6B",
    "contact_email": "support@mynewapp.com",
    "website": "https://mynewapp.com",
    "tc": {
      "last_updated": "March 1, 2025",
      "effective_date": "March 1, 2025",
      "sections": [
        {
          "title": "Section Title",
          "body": "Section content yahan likhein..."
        }
      ]
    },
    "privacy": {
      "last_updated": "March 1, 2025",
      "effective_date": "March 1, 2025",
      "sections": [
        {
          "title": "Section Title",
          "body": "Section content yahan likhein..."
        }
      ]
    }
  }
}
```

Bas! File commit karo aur GitHub Pages automatically deploy ho jaayega.

---

## URL Format

| URL | Kya dikhega |
|-----|-------------|
| `?app=app_a&type=tc` | App A ka Terms & Conditions |
| `?app=app_a&type=privacy` | App A ki Privacy Policy |
| `?app=app_b&type=tc` | App B ka Terms & Conditions |
| `?app=app_b&type=privacy` | App B ki Privacy Policy |

Default tab `tc` hai agar `type` parameter nahi diya.

---

## App Colors Customize Karna

Har app ka `color` field header aur accents ka color set karta hai:

```json
"color": "#6C63FF"   ← purple
"color": "#00C9A7"   ← teal
"color": "#FF6B6B"   ← coral
"color": "#F59E0B"   ← amber
```
