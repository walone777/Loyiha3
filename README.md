# English Tenses Master - Interactive Learning Platform

Professional, interactive English learning web app focused on mastering all 12 basic English tenses. Built with modern web technologies and educational best practices.

## 🌟 Features

### 📚 **Comprehensive Tense Coverage**
- **12 Complete Tenses**: All major English tenses with detailed explanations
- **Bilingual Support**: Full content in English and Uzbek
- **Interactive Theory**: Structured learning with clear examples and usage rules

### 🧩 **Interactive Learning Tools**

#### 📘 Theory Module
- Comprehensive explanations for each tense
- Sentence structure breakdowns (positive, negative, questions)
- Usage scenarios and rules
- Time markers and indicators

#### ✍️ Examples Section
- Real-world example sentences
- English sentences with Uzbek translations
- Type-categorized examples (positive, negative, questions, etc.)
- **🔊 Click-to-Speak**: Audio pronunciation for each sentence

#### 🎲 Sentence Generator
- Random sentence generation for practice
- Pattern-based learning
- Bookmark favorite sentences
- Text-to-speech integration

#### 🧪 Testing System
- **Smart Question Selection**: Randomly picks 5 questions from 30+ available
- Multiple choice and fill-in-the-blank questions
- Instant feedback with detailed explanations
- **Progress Tracking**: Monitors completion and best scores
- Performance analytics and recommendations

#### 🔄 Comparison Tool
- Side-by-side tense comparisons
- Structure and usage differences
- Interactive comparison tables
- Context-based usage guidelines

### 🎨 **Modern UI/UX**
- **Responsive Design**: Optimized for mobile and desktop
- **Dark/Light Mode**: Toggle between themes
- **Clean Typography**: Professional fonts optimized for learning
- **Accessibility**: WCAG compliant with proper contrast and navigation
- **Smooth Animations**: Enhanced user experience with CSS transitions

### 🚀 **Advanced Features**
- **Progress Tracker**: Visual progress indicators for each tense
- **Local Storage**: Saves progress and preferences
- **Bookmark System**: Save favorite sentences and examples
- **Language Toggle**: Switch between English-only and bilingual modes
- **Offline Ready**: Works without internet after initial load

## 🏗️ **Technical Architecture**

### **Frontend Stack**
- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Modern styling with CSS Grid/Flexbox and custom properties
- **Vanilla JavaScript**: No dependencies, lightweight and fast
- **Progressive Enhancement**: Works on all modern browsers

### **Data Structure**
- **JSON-based**: Modular, easily extendable tense data
- **Type-safe**: Structured data with consistent formatting
- **Multilingual**: Built-in support for multiple languages

### **File Structure**
```
English/
├── index.html              # Main application entry point
├── styles.css              # Complete styling and responsive design
├── app.js                  # Core application logic and interactions
├── tenses-data.json        # Complete dataset for all 12 tenses
├── additional-tenses.json  # Extended tense data (legacy)
└── README.md              # Documentation
```

## 📖 **Included Tenses**

### **Present Tenses**
1. **Present Simple** - Habits, facts, routines
2. **Present Continuous** - Actions happening now, temporary situations
3. **Present Perfect** - Completed actions with present relevance
4. **Present Perfect Continuous** - Duration from past to present

### **Past Tenses**
5. **Past Simple** - Completed past actions
6. **Past Continuous** - Ongoing past actions, interrupted actions
7. **Past Perfect** - Actions completed before another past action
8. **Past Perfect Continuous** - Duration before past events

### **Future Tenses**
9. **Future Simple** - Predictions, promises, spontaneous decisions
10. **Future Continuous** - Actions in progress at future time
11. **Future Perfect** - Actions completed before future time
12. **Future Perfect Continuous** - Duration up to future point

## 🚀 **Quick Start**

### **Method 1: Local Server (Recommended)**
```bash
# Navigate to project directory
cd English

# Start local server (Python)
python -m http.server 8000

# Or with Node.js
npx serve -p 8000

# Open browser to http://localhost:8000
```

### **Method 2: Direct File Opening**
1. Download all files to a local directory
2. Open `index.html` in a modern web browser
3. ⚠️ Note: Some features may be limited due to CORS restrictions

## 💡 **Usage Guide**

### **Navigation**
- **Sidebar**: Browse tenses by category (Present, Past, Future)
- **Progress Indicators**: Green checkmarks show completed tenses
- **Tab System**: Switch between Theory, Examples, Generator, Test, and Compare

### **Learning Flow**
1. **Start with Theory**: Understand the tense structure and usage
2. **Study Examples**: See real-world applications
3. **Practice with Generator**: Create and listen to random sentences
4. **Test Knowledge**: Take interactive quizzes
5. **Compare Tenses**: Understand differences and similarities

### **Features Usage**
- **🔊 Audio**: Click speaker icons to hear pronunciation
- **🌙 Dark Mode**: Toggle theme in header
- **🇺🇿/🇬🇧 Language**: Switch between English and Uzbek
- **📚 Bookmarks**: Save favorite sentences for review
- **📊 Progress**: Track completion and scores for each tense

## 🎯 **Educational Benefits**

### **For Students**
- **Visual Learning**: Clear structure breakdowns and examples
- **Audio Learning**: Native pronunciation for all sentences
- **Progressive Difficulty**: Build from simple to complex concepts
- **Self-Paced**: Learn at your own speed with progress tracking

### **For Teachers**
- **Structured Curriculum**: Complete coverage of all tenses
- **Assessment Tools**: Built-in testing with detailed feedback
- **Bilingual Support**: Bridge language learning gaps
- **Progress Monitoring**: Track student advancement

## 🔧 **Customization**

### **Adding New Tenses**
1. Edit `tenses-data.json`
2. Follow the existing structure:
```json
{
  "new_tense": {
    "id": "tense_id",
    "name": {"en": "English Name", "uz": "Uzbek Name"},
    "theory": { /* theory object */ },
    "examples": [ /* examples array */ ],
    "test_questions": [ /* questions array */ ]
  }
}
```

### **Adding Languages**
1. Add language codes to data structure
2. Update language toggle in HTML
3. Extend JavaScript language switching logic

### **Styling Customization**
- **CSS Variables**: Modify color scheme in `:root`
- **Responsive Breakpoints**: Adjust media queries
- **Typography**: Change font families and sizes
- **Animations**: Customize transition timings

## 🌐 **Browser Support**
- **Chrome/Edge**: Full support (recommended)
- **Firefox**: Full support
- **Safari**: Full support
- **Mobile Browsers**: Optimized responsive design
- **Minimum**: ES6+ support required

## 📱 **Mobile Optimization**
- **Touch-Friendly**: Large tap targets and gesture support
- **Responsive Layout**: Adapts to all screen sizes
- **Performance**: Optimized for mobile networks
- **PWA-Ready**: Can be installed as app

## 🔒 **Privacy & Data**
- **No External APIs**: Completely offline-capable
- **Local Storage Only**: Data stays on user's device
- **No Tracking**: Privacy-focused design
- **GDPR Compliant**: No personal data collection

## 🤝 **Contributing**
This is an educational project. Suggestions for improvements:
- Additional languages
- More tense examples
- Enhanced accessibility features
- Additional quiz question types

## 📄 **License**
Educational use license. Free for learning and teaching purposes.

## 🙏 **Acknowledgments**
- Modern CSS techniques from industry best practices
- Accessibility guidelines from WCAG 2.1
- Educational methodology from ESL teaching standards
- Font choices optimized for readability and learning

---

**🎓 Happy Learning!** Master English tenses with confidence using this comprehensive, interactive platform.

```
# English Tenses Master - Kirish Sahifasi

## O'zbekcha (Uzbek)

### Xususiyatlar:
- **Zamonaviy dizayn** - Chiroyli va zamonaviy interfeys
- **Mobil qurilmalarga mos** - Barcha qurilmalarda mukammal ishlaydi
- **Ikki tilli qo'llab-quvvatlash** - Ingliz va O'zbek tillari
- **Foydalanuvchi autentifikatsiyasi** - Ro'yxatdan o'tish va mehmon rejimi
- **Qorong'u/Yorug' rejimlar** - Ko'z qulay rejimlar
- **Animatsiyalar** - Silliq o'tishlar va effektlar

### Foydalanish:
1. `landing.html` ni brauzeringizda oching
2. Til va rejimni tanlang (EN/UZ, Light/Dark)
3. "Start Learning" - ro'yxatdan o'tish uchun
4. "Try as Guest" - mehmon sifatida kirish uchun
5. Ma'lumotlarni to'ldiring va o'rganishni boshlang

### Mobil xususiyatlari:
- **Touch-friendly** - Barmoq uchun qulay tugmalar
- **Responsive design** - Har qanday ekran o'lchamiga mos
- **Mobile navigation** - Mobil menyu
- **Optimized fonts** - Mobilda oson o'qiladigan shriftlar

---

## English

### Features:
- **Modern design** - Beautiful and contemporary interface
- **Mobile responsive** - Works perfectly on all devices
- **Bilingual support** - English and Uzbek languages
- **User authentication** - Registration and guest mode
- **Dark/Light themes** - Eye-friendly modes
- **Animations** - Smooth transitions and effects

### Usage:
1. Open `landing.html` in your browser
2. Choose language and theme (EN/UZ, Light/Dark)
3. "Start Learning" - for registration
4. "Try as Guest" - for guest access
5. Fill in details and start learning

### Mobile Features:
- **Touch-friendly** - Finger-friendly buttons
- **Responsive design** - Adapts to any screen size
- **Mobile navigation** - Mobile-optimized menu
- **Optimized fonts** - Easy-to-read fonts on mobile

## Fayllar / Files:

- `landing.html` - Kirish sahifasi / Landing page
- `landing-styles.css` - Kirish sahifasi stillari / Landing page styles
- `landing-script.js` - Kirish sahifasi JavaScript / Landing page JavaScript
- `index.html` - Asosiy o'quv ilovasi / Main learning app
- `styles.css` - Asosiy ilovaning stillari / Main app styles
- `app.js` - Asosiy ilovaning JavaScript / Main app JavaScript

## Klaviatura Tugmalari / Keyboard Shortcuts:

- `Alt + L` - Login modalini ochish / Open login modal
- `Alt + G` - Mehmon modalini ochish / Open guest modal
- `Alt + T` - Mavzu o'zgartirish / Toggle theme
- `Escape` - Modalni yopish / Close modal

## Texnik Ma'lumotlar / Technical Details:

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Fonts**: Inter, JetBrains Mono
- **Icons**: Font Awesome 6.4.0
- **Responsive**: Mobile-first design
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Storage**: LocalStorage for user preferences

## Sozlash / Setup:

1. Barcha fayllarni bir papkaga joylashtiring / Place all files in one folder
2. `landing.html` ni brauzeringizda oching / Open `landing.html` in browser
3. Yoki HTTP serverdan foydalaning / Or use HTTP server:
   ```bash
   python -m http.server 8080
   # keyin browser da: http://localhost:8080/landing.html
   # then in browser: http://localhost:8080/landing.html
   ```

## Mobil Test / Mobile Testing:

1. Brauzeringizda Developer Tools ni oching (F12)
2. Device simulation rejimiga o'ting
3. Turli qurilma o'lchamlarini sinab ko'ring
4. Touch events va responsiveness ni tekshiring

---

**Muallif / Author**: English Tenses Master Team  
**Versiya / Version**: 2.0  
**Sana / Date**: 2024
