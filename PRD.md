# E-Pen Drawing Application - Product Requirements Document

**Versiyon**: 1.0  
**Tarih**: 2026-01-29  
**Proje**: E-Pen Digital Drawing Application

---

## 1. Proje Özeti

### 1.1 Proje Adı

E-Pen Drawing Application

### 1.2 Kısa Açıklama

E-Pen, HTML5 Canvas ve vanilla JavaScript kullanılarak geliştirilen modern bir web tabanlı dijital çizim uygulamasıdır. Kullanıcıların tarayıcıda doğrudan çizim yapmasına, eserlerini kaydetmesine ve paylaşmasına olanak tanır.

### 1.3 Proje Amacı

Bu proje, Task-Directed Development metodolojisini uygulayarak AI destekli yazılım geliştirmenin sistematik bir yaklaşımını göstermek ve kullanıcılara profesyonel bir çizim deneyimi sunmak için geliştirilmiştir.

---

## 2. Hedef Kitle

### 2.1 Birincil Kullanıcılar

- **Dijital Sanatçılar**: Hızlı eskizler ve konsept çizimleri yapmak isteyen sanatçılar
- **Öğrenciler**: Ders notlarını görselleştirmek veya çizim yapmak isteyen öğrenciler
- **Tasarımcılar**: Hızlı mockup'lar ve wireframe'ler oluşturmak isteyen tasarımcılar

### 2.2 İkincil Kullanıcılar

- **Çocuklar**: Eğlenceli çizim aktiviteleri yapmak isteyen çocuklar
- **Eğitimciler**: Ders materyalleri oluşturmak isteyen öğretmenler

### 2.3 Kullanıcı Personası

- **Ad**: Alex - Dijital Sanatçı
- **Yaş**: 25-35
- **Teknik Seviye**: Orta
- **İhtiyaçlar**: Hızlı çizim yapabilme, eserlerini kaydetme, farklı çizim araçları kullanma
- **Zorluklar**: Karmaşık yazılımların öğrenme eğrisi, maliyetli abonelikler

---

## 3. Kullanıcı Hikayeleri (User Stories)

### 3.1 Çizim Araçları

- **US-001**: As a user, I want to select different drawing tools (Brush, Pencil, Marker), so that I can create different visual effects
- **US-002**: As a user, I want to adjust brush size, so that I can draw with different stroke widths
- **US-003**: As a user, I want to choose colors from a color picker, so that I can use any color I want
- **US-004**: As a user, I want to use preset colors, so that I can quickly access common colors

### 3.2 Canvas İşlemleri

- **US-005**: As a user, I want to draw on a canvas, so that I can create artwork
- **US-006**: As a user, I want to undo my last stroke, so that I can correct mistakes
- **US-007**: As a user, I want to clear the entire canvas, so that I can start fresh
- **US-008**: As a user, I want to export my artwork as PNG, so that I can save and share it

### 3.3 Kullanıcı Deneyimi

- **US-009**: As a user, I want the application to work on my tablet, so that I can draw with touch
- **US-010**: As a user, I want a responsive interface, so that I can use it on different screen sizes
- **US-011**: As a user, I want smooth drawing performance, so that my strokes appear instantly

---

## 4. Teknik Stack

### 4.1 Frontend

- **Framework**: Vanilla JavaScript (ES6+)
- **Canvas API**: HTML5 Canvas
- **Styling**: Modern CSS3 (CSS Variables, Flexbox, Grid)
- **Build Tool**: Vite
- **Package Manager**: npm

### 4.2 Backend

- **Runtime**: None (Pure client-side application)
- **Storage**: LocalStorage (for settings/preferences)

### 4.3 Veritabanı

- **Tür**: None (Stateless application)

### 4.4 Deployment & Hosting

- **Frontend**: Vercel/Netlify/GitHub Pages
- **Build**: Static files (HTML, CSS, JS)

### 4.5 Diğer Araçlar

- **Version Control**: Git
- **Package Manager**: npm
- **Linting**: ESLint (optional)
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)

---

## 5. UI/UX Gereksinimleri

### 5.1 Tasarım Prensipleri

- **Stil**: Modern, Minimalist, Clean
- **Renk Paleti**:
  - Primary: #4A90E2 (Mavi)
  - Secondary: #50C878 (Yeşil)
  - Accent: #FF6B6B (Kırmızı)
  - Background: #F5F7FA (Açık Gri)
  - Canvas Background: #FFFFFF (Beyaz)
  - Text: #2C3E50 (Koyu Gri)

### 5.2 Responsive Tasarım

- **Mobil**: 320px - 768px (Touch-optimized controls)
- **Tablet**: 768px - 1024px (Full feature set)
- **Desktop**: 1024px+ (Optimal experience)

### 5.3 Temel Bileşenler

- [ ] Toolbar (Çizim araçları seçimi)
- [ ] Color Picker (Renk seçici)
- [ ] Brush Size Slider (Fırça boyutu kontrolü)
- [ ] Canvas Area (Çizim alanı)
- [ ] Action Buttons (Undo, Clear, Export)
- [ ] Preset Colors Panel (Hazır renkler)

### 5.4 Kullanıcı Deneyimi

- **Yükleme Süreleri**: < 1 saniye (ilk yükleme)
- **Animasyonlar**: Smooth transitions, hover effects
- **Erişilebilirlik**: Keyboard navigation support, ARIA labels
- **Touch Support**: Multi-touch drawing support, gesture recognition

---

## 6. Veritabanı Şeması

Bu uygulama stateless bir uygulamadır ve veritabanı gerektirmez. Kullanıcı ayarları (tercih edilen renk, fırça boyutu vb.) LocalStorage'da saklanabilir.

### 6.1 LocalStorage Yapısı

```javascript
{
  "epen_settings": {
    "lastTool": "brush",
    "lastColor": "#000000",
    "lastBrushSize": 5
  }
}
```

---

## 7. API Gereksinimleri

Bu uygulama harici API kullanmaz. Tüm işlemler client-side gerçekleşir.

### 7.1 Canvas API Kullanımı

- `getContext('2d')` - 2D çizim context'i
- `beginPath()`, `moveTo()`, `lineTo()`, `stroke()` - Çizim metodları
- `clearRect()` - Canvas temizleme
- `toDataURL()` - PNG export için

---

## 8. Güvenlik Gereksinimleri

### 8.1 Client-Side Güvenlik

- XSS koruması (user input sanitization)
- Content Security Policy headers
- HTTPS zorunluluğu (production)

### 8.2 Veri Güvenliği

- LocalStorage verileri şifrelenmez (sadece ayarlar)
- Çizim verileri sunucuya gönderilmez

---

## 9. Performans Hedefleri

### 9.1 Sayfa Yükleme Süreleri

- **İlk Yükleme**: < 1 saniye
- **Canvas Render**: < 16ms (60 FPS)
- **Export İşlemi**: < 500ms

### 9.2 Optimizasyon

- Code splitting (Vite ile otomatik)
- Canvas optimization (requestAnimationFrame)
- Event debouncing (brush size slider)
- Lazy loading (gerekirse)

---

## 10. Bağımlılıklar ve Entegrasyonlar

### 10.1 Harici Kütüphaneler

- **Vite**: Build tool ve dev server
- **None**: Pure vanilla JavaScript (no frameworks)

### 10.2 Browser APIs

- HTML5 Canvas API
- LocalStorage API
- File Download API (export için)

---

## 11. Test Stratejisi

### 11.1 Unit Tests

- Canvas drawing functions
- Color picker logic
- Undo/Redo functionality
- Export functionality

### 11.2 Integration Tests

- Tool switching
- Color selection
- Brush size adjustment
- Touch event handling

### 11.3 E2E Tests

- Complete drawing workflow
- Export process
- Responsive behavior

---

## 12. Deployment ve DevOps

### 12.1 CI/CD Pipeline

- GitHub Actions (optional)
- Automated build on push
- Deploy to Vercel/Netlify

### 12.2 Environment Variables

- None required (static application)

### 12.3 Monitoring

- Browser console logging (development)
- Error tracking (optional: Sentry)

---

## 13. Dokümantasyon Gereksinimleri

- [x] README.md
- [x] PRD.md (this document)
- [ ] TASKS.md (to be created)
- [ ] WORKFLOW.md (to be created)
- [ ] Code comments (inline documentation)

---

## 14. Başarı Kriterleri

- [ ] Tüm çizim araçları çalışıyor (Brush, Pencil, Marker)
- [ ] Renk seçici ve preset renkler çalışıyor
- [ ] Fırça boyutu ayarı çalışıyor (1-50px)
- [ ] Undo fonksiyonu çalışıyor
- [ ] Canvas temizleme çalışıyor
- [ ] PNG export çalışıyor
- [ ] Responsive tasarım tüm cihazlarda çalışıyor
- [ ] Touch desteği tabletlerde çalışıyor
- [ ] Performans hedefleri karşılandı (< 16ms render)

---

## 15. Özellik Detayları

### 15.1 Çizim Araçları

#### Brush Tool

- Yumuşak kenarlı çizgiler
- Opacity: 100%
- Smooth stroke rendering

#### Pencil Tool

- Keskin kenarlı çizgiler
- Opacity: 100%
- Pixel-perfect rendering

#### Marker Tool

- Yarı saydam çizgiler
- Opacity: 50%
- Overlay efekti

### 15.2 Renk Seçimi

- Full color picker (RGB/HEX input)
- Preset colors: Black, White, Red, Green, Blue, Yellow, Orange, Purple
- Recent colors (son 5 kullanılan renk)

### 15.3 Fırça Boyutu

- Range: 1px - 50px
- Slider kontrolü
- Visual preview

### 15.4 Undo Sistemi

- Son stroke'u geri alma
- History stack (max 50 adım)
- Memory efficient implementation

---

## 16. Gelecek Özellikler (v2.0)

- [ ] Redo functionality
- [ ] Layer system
- [ ] Shape tools (Rectangle, Circle, Line)
- [ ] Text tool
- [ ] Image import/export
- [ ] Cloud save integration
- [ ] Collaboration features
- [ ] Custom brush presets
- [ ] Pressure sensitivity (for tablets with stylus)

---

## 17. Notlar ve Varsayımlar

- Modern tarayıcı desteği varsayılır (Canvas API desteği)
- Touch cihazlar için optimize edilmiştir
- Offline çalışabilir (PWA özellikleri eklenebilir)
- Çizim verileri sadece export edildiğinde kaydedilir

---

## 18. Referanslar

- HTML5 Canvas API Documentation
- Task-Directed Development Methodology
- Modern Web App Best Practices
