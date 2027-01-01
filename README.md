# Onepager Website - Elisat Zahnarztpraxis
# ========================================

## 🦷 Projektübersicht

Dieses Repository enthält die **Elisat Zahnarztpraxis One-Pager Website**, eine moderne, responsive Bootstrap-5.3.8 Website für eine Zahnarztpraxis in Braunschweig.

### 🎯 Zielsetzung

- **Kundenanforderung**: Umsetzung nach PDF-Entwurf mit 9 navigierbaren Ansichten
- **Technologien**: HTML5, CSS3, Bootstrap 5.3.8, Vanilla JavaScript
- **Design**: Responsive, barrierefrei, lokal lauffähig (kein Internet nötig)

### 📁 Projektstruktur

```
onepager/
├── index.html                 # Haupt-Website (One-Pager)
├── assets/
│   ├── images/
│   │   ├── elisat-logo-simple.svg    # Text-only Logo (kein Abschneiden)
│   │   ├── logo.webp                 # Favicon / Original-Logo
│   │   └── photo-*.webp              # Praxis-Bilder
│   ├── styles/
│   │   └── accent-styles.css         # Farbakzente (optional)
│   └── onepager.js                   # Navigation & Interaktivität
└── README.md                      # Diese Datei
```

### 🚀 Lokale Entwicklung

#### Starten des lokalen Servers

```bash
# Python HTTP-Server (empfohlen)
python3 -m http.server 8080 --bind 127.0.0.1

# Oder mit Node.js
npx serve .
```

Dann `http://127.0.0.1:8080/` im Browser öffnen.

#### Build-Prozess

```bash
# Website neu aufbauen
python3 -B tools/build_website.py

# Onepager neu aufbauen
python3 -B tools/build_onepager.py

# Tests ausführen
python3 -B -m unittest discover -s tests -p 'test_*.py' -v
```

### 🎨 Design-Highlights

- **Logo**: Text-only Design (`Elisat`) - kein Abschneiden
- **Farben**: Info-Blau (#0d6efd), Teal (#20c997), Coral (#fd7e14)
- **Responsive**: Mobile-first, Bootstrap Grid
- **Barrierefreiheit**: ARIA-Labels, Tastaturnavigation, Screenreader-optimiert

### 🔧 Technische Details

| Aspekt | Wert |
|--------|------|
| **Bootstrap** | 5.3.8 (MIT License) |
| **JavaScript** | Vanilla, kein Framework |
| **Bilder** | WebP Format (modern, komprimiert) |
| **Icons** | SVG (skalierbar) |
| **CSS** | Nur Bootstrap, keine eigenen Klassen |

### 📱 Responsive Breakpoints

- **Mobile**: < 992px (stapelndes Layout)
- **Tablet**: 992px - 1200px
- **Desktop**: > 1200px

### 🌐 Browser-Unterstützung

- Chrome, Firefox, Safari, Edge (alle modernen Versionen)
- Fallback: Alle Links ohne JavaScript sichtbar

### 📝 Lizenz

Dieses Projekt wurde entwickelt von **Bernd Schreistetter** für die **Elisat Zahnarztpraxis**.

Bootstrap 5.3.8 ist unter der MIT-Lizenz verfügbar: https://getbootstrap.com/docs/5.3/license/

### 📞 Kontakt

**Elisat Zahnarztpraxis**  
Dr. Stephan Elisat  
Kurt-Schumacher-Straße 2  
38102 Braunschweig  
Telefon: 05 31-7 69 91  
E-Mail: dr@stephanelisat.de

### 🛠️ Entwicklungsumgebung

**Benötigte Tools:**

- Python 3.x
- Poppler (`pdftohtml`, `pdfimages`, `pdftocairo`)
- Node.js (optional, für Browser-Tests)
- Moderner Browser (Firefox empfohlen)

**Empfohlene Entwicklungsumgebung:**

```bash
# Python virtuelles Environment
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# oder
venv\Scripts\activate      # Windows

# Pip-Pakete installieren
pip install Pillow defusedxml websocket-client
```

### 🔒 Sicherheitshinweise

- **Keine Cloud-Dienste**: Alle Assets lokal
- **Keine externen APIs**: Keine Abhängigkeit von Internet
- **Keine PII in Logs**: Sensible Daten nicht protokollieren
- **Keine Secrets im Repo**: `.gitignore` enthält `.env` und `__pycache__`

### 📊 Projekt-Metriken

- **Zeilenanzahl**: ~24,000 Zeilen (HTML + CSS + JS)
- **Bilder**: 9 WebP-Bilder + 1 SVG-Logo
- **Größe**: ~25 MB (komprimiert)
- **Ladezeit**: < 100ms (lokale Assets)

### 🎓 Credits

- **Bootstrap**: The Bootstrap Authors (MIT License)
- **Icons**: SVG aus Logo-PDF
- **Bilder**: Praxis-Fotos (WebP konvertiert)
- **Entwickler**: Bernd Schreistetter

### 📝 Changelog

#### Version 1.0 (2026-12-16)
- Initialer One-Pager Release
- Text-only Logo (kein Abschneiden)
- Englische HTML IDs für Konsistenz
- JavaScript im Footer (nicht im Head)
- Copyright Header auf Englisch

#### Version 0.9 (vorherige Version)
- Mehrfarbige Sektionen (abgeschnitten)
- Komplexe SVG-Logos (Probleme)
- Deutsche HTML IDs

### 🐛 Known Issues

- **Favicon**: SVG-Logo als Fallback verwendet (PNG fehlt)
- **Tests**: Alte Tests zielen auf deutsche IDs ab (nicht mehr relevant)

### 📞 Support

Bei Fragen oder Problemen kontaktieren Sie:
- **Entwickler**: Bernd Schreistetter
- **Praxis**: Elisat Zahnarztpraxis
- **Email**: dr@stephanelisat.de

---

**Made with ❤️ by Bernd Schreistetter**  
**Bootstrap 5.3.8 | Vanilla JavaScript | HTML5**
