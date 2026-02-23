# Görev Listesi - E-Pen Drawing Application

## Genel Bakış

- **Toplam Görev Sayısı**: 25
- **Tahmini Toplam Süre**: 20-25 saat
- **Durum**: 🚧 Başlangıç Aşaması

---

## Görevler

### 1. Proje Kurulumu

- [ ] **TASK-001**: Proje yapısını oluştur

  - **Kategori**: Setup
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: Yok
  - **Açıklama**:
    - Proje klasör yapısını oluştur (src/, public/, dist/)
    - package.json dosyasını yapılandır
    - Vite yapılandırmasını ekle
    - .gitignore dosyasını oluştur
  - **Kabul Kriterleri**:
    - Proje klasör yapısı hazır
    - `npm install` çalışıyor
    - `npm run dev` dev server'ı başlatıyor
  - **Tahmini Süre**: 1 saat

- [ ] **TASK-002**: Temel HTML yapısını oluştur

  - **Kategori**: Frontend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-001
  - **Açıklama**:
    - index.html dosyasını oluştur
    - Canvas elementini ekle
    - Toolbar yapısını oluştur
    - Semantic HTML5 kullan
  - **Kabul Kriterleri**:
    - HTML dosyası geçerli
    - Canvas elementi mevcut
    - Temel yapı görünür
  - **Tahmini Süre**: 1 saat

- [ ] **TASK-003**: Temel CSS stillerini oluştur
  - **Kategori**: Frontend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-002
  - **Açıklama**:
    - CSS dosyasını oluştur
    - CSS Variables tanımla (renk paleti)
    - Layout yapısını oluştur (Flexbox/Grid)
    - Responsive tasarım başlangıcı
  - **Kabul Kriterleri**:
    - Tüm renkler CSS variables ile tanımlı
    - Layout responsive
    - Modern görünüm
  - **Tahmini Süre**: 2 saat

### 2. Canvas ve Çizim Altyapısı

- [ ] **TASK-004**: Canvas context'i ve temel çizim fonksiyonlarını oluştur

  - **Kategori**: Backend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-002
  - **Açıklama**:
    - Canvas context'i al
    - Mouse event listener'ları ekle (mousedown, mousemove, mouseup)
    - Temel çizim fonksiyonunu implement et
    - Çizgi çizme mantığını oluştur
  - **Kabul Kriterleri**:
    - Canvas'a mouse ile çizim yapılabiliyor
    - Çizgiler smooth görünüyor
    - Event'ler doğru çalışıyor
  - **Tahmini Süre**: 2 saat

- [ ] **TASK-005**: Touch event desteğini ekle
  - **Kategori**: Backend
  - **Öncelik**: Orta
  - **Bağımlılıklar**: TASK-004
  - **Açıklama**:
    - Touch event listener'ları ekle (touchstart, touchmove, touchend)
    - Touch ve mouse event'lerini birleştir
    - Multi-touch desteği (sadece ilk touch'u kullan)
    - Prevent default davranışları
  - **Kabul Kriterleri**:
    - Tablet'te touch ile çizim yapılabiliyor
    - Mouse ve touch aynı anda çalışmıyor
    - Smooth touch çizimi
  - **Tahmini Süre**: 1.5 saat

### 3. Çizim Araçları

- [ ] **TASK-006**: Brush tool'u implement et

  - **Kategori**: Backend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-004
  - **Açıklama**:
    - Brush tool class'ı oluştur
    - Yumuşak kenarlı çizgiler (lineCap: 'round', lineJoin: 'round')
    - Opacity: 100%
    - Smooth stroke rendering
  - **Kabul Kriterleri**:
    - Brush tool seçilebiliyor
    - Yumuşak çizgiler çiziliyor
    - Diğer tool'lardan farklı görünüyor
  - **Tahmini Süre**: 1 saat

- [ ] **TASK-007**: Pencil tool'u implement et

  - **Kategori**: Backend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-006
  - **Açıklama**:
    - Pencil tool class'ı oluştur
    - Keskin kenarlı çizgiler (lineCap: 'square')
    - Opacity: 100%
    - Pixel-perfect rendering
  - **Kabul Kriterleri**:
    - Pencil tool seçilebiliyor
    - Keskin çizgiler çiziliyor
    - Brush'tan farklı görünüyor
  - **Tahmini Süre**: 1 saat

- [ ] **TASK-008**: Marker tool'u implement et

  - **Kategori**: Backend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-007
  - **Açıklama**:
    - Marker tool class'ı oluştur
    - Yarı saydam çizgiler (globalAlpha: 0.5)
    - Overlay efekti
    - Opacity: 50%
  - **Kabul Kriterleri**:
    - Marker tool seçilebiliyor
    - Yarı saydam çizgiler çiziliyor
    - Overlay efekti görünüyor
  - **Tahmini Süre**: 1 saat

- [ ] **TASK-009**: Tool seçim UI'sını oluştur
  - **Kategori**: Frontend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-006, TASK-007, TASK-008
  - **Açıklama**:
    - Toolbar'a tool butonları ekle
    - Aktif tool'u görsel olarak işaretle
    - Tool değiştirme event handler'ı
    - Icon'lar veya text labels
  - **Kabul Kriterleri**:
    - Tool butonları görünüyor
    - Aktif tool highlight ediliyor
    - Tool değiştirme çalışıyor
  - **Tahmini Süre**: 1 saat

### 4. Renk Yönetimi

- [ ] **TASK-010**: Renk seçici (color picker) implement et

  - **Kategori**: Frontend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-004
  - **Açıklama**:
    - HTML5 color input kullan veya custom picker oluştur
    - RGB/HEX input alanları
    - Renk önizleme alanı
    - Seçilen rengi canvas'a uygula
  - **Kabul Kriterleri**:
    - Renk seçilebiliyor
    - Seçilen renk canvas'ta kullanılıyor
    - Renk önizleme çalışıyor
  - **Tahmini Süre**: 2 saat

- [ ] **TASK-011**: Preset renkler panelini oluştur
  - **Kategori**: Frontend
  - **Öncelik**: Orta
  - **Bağımlılıklar**: TASK-010
  - **Açıklama**:
    - 8 preset renk butonu oluştur
    - Renkler: Black, White, Red, Green, Blue, Yellow, Orange, Purple
    - Tıklanınca rengi seç
    - Görsel olarak aktif rengi göster
  - **Kabul Kriterleri**:
    - Preset renkler görünüyor
    - Tıklanınca renk seçiliyor
    - Aktif renk işaretleniyor
  - **Tahmini Süre**: 1 saat

### 5. Fırça Kontrolleri

- [ ] **TASK-012**: Fırça boyutu slider'ını oluştur

  - **Kategori**: Frontend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-004
  - **Açımlama**:
    - Range input (1-50px) oluştur
    - Değer gösterimi (sayı)
    - Visual preview (daire veya çizgi)
    - Event handler ile canvas'a uygula
  - **Kabul Kriterleri**:
    - Slider çalışıyor
    - Değer görünüyor
    - Canvas'ta fırça boyutu değişiyor
  - **Tahmini Süre**: 1.5 saat

- [ ] **TASK-013**: Fırça boyutu preview'unu iyileştir
  - **Kategori**: Frontend
  - **Öncelik**: Düşük
  - **Bağımlılıklar**: TASK-012
  - **Açıklama**:
    - Mouse hover'da preview göster
    - Cursor'u fırça boyutuna göre değiştir
    - Smooth preview animasyonu
  - **Kabul Kriterleri**:
    - Preview görünüyor
    - Cursor değişiyor
    - Animasyon smooth
  - **Tahmini Süre**: 1 saat

### 6. Undo Sistemi

- [ ] **TASK-014**: Undo history sistemini oluştur

  - **Kategori**: Backend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-004
  - **Açıklama**:
    - Her stroke'u history array'ine kaydet
    - Canvas state'ini ImageData olarak sakla
    - Max 50 adım history
    - Memory efficient implementation
  - **Kabul Kriterleri**:
    - Her çizim kaydediliyor
    - History stack çalışıyor
    - Memory kullanımı optimize
  - **Tahmini Süre**: 2 saat

- [ ] **TASK-015**: Undo butonu ve fonksiyonunu implement et
  - **Kategori**: Frontend/Backend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-014
  - **Açıklama**:
    - Undo butonu ekle
    - Son stroke'u geri al
    - Canvas'ı önceki state'e geri yükle
    - History boşsa butonu disable et
  - **Kabul Kriterleri**:
    - Undo butonu çalışıyor
    - Son çizim geri alınıyor
    - Boş history'de buton disable
  - **Tahmini Süre**: 1 saat

### 7. Canvas İşlemleri

- [ ] **TASK-016**: Clear canvas fonksiyonunu implement et

  - **Kategori**: Backend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-004
  - **Açıklama**:
    - Clear butonu ekle
    - Confirmation dialog (opsiyonel)
    - Canvas'ı temizle (clearRect veya yeni canvas)
    - History'yi temizle
  - **Kabul Kriterleri**:
    - Clear butonu çalışıyor
    - Canvas temizleniyor
    - History temizleniyor
  - **Tahmini Süre**: 0.5 saat

- [ ] **TASK-017**: Canvas boyutlandırma ve responsive yapı
  - **Kategori**: Frontend
  - **Öncelik**: Orta
  - **Bağımlılıklar**: TASK-002
  - **Açıklama**:
    - Canvas'ı container'a göre boyutlandır
    - Window resize event handler
    - Retina display desteği (devicePixelRatio)
    - Aspect ratio koruma
  - **Kabul Kriterleri**:
    - Canvas responsive
    - Resize'da düzgün çalışıyor
    - Retina display'de keskin görünüyor
  - **Tahmini Süre**: 2 saat

### 8. Export Fonksiyonu

- [ ] **TASK-018**: PNG export fonksiyonunu implement et
  - **Kategori**: Backend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-004
  - **Açıklama**:
    - toDataURL() kullanarak PNG oluştur
    - Download link oluştur
    - Dosya adı: epen-drawing-[timestamp].png
    - Export butonu ekle
  - **Kabul Kriterleri**:
    - Export butonu çalışıyor
    - PNG dosyası indiriliyor
    - Dosya adı doğru
    - Görüntü kalitesi iyi
  - **Tahmini Süre**: 1 saat

### 9. UI/UX İyileştirmeleri

- [ ] **TASK-019**: Toolbar tasarımını iyileştir

  - **Kategori**: Frontend
  - **Öncelik**: Orta
  - **Bağımlılıklar**: TASK-009, TASK-010, TASK-011, TASK-012
  - **Açıklama**:
    - Modern toolbar tasarımı
    - Icon'lar ekle (SVG veya icon font)
    - Hover efektleri
    - Active state'ler
    - Gruplandırma (tools, colors, actions)
  - **Kabul Kriterleri**:
    - Toolbar modern görünüyor
    - Icon'lar görünüyor
    - Hover efektleri çalışıyor
  - **Tahmini Süre**: 2 saat

- [ ] **TASK-020**: Responsive tasarımı tamamla

  - **Kategori**: Frontend
  - **Öncelik**: Yüksek
  - **Bağımlılıklar**: TASK-003
  - **Açıklama**:
    - Mobil görünümü optimize et
    - Tablet görünümü optimize et
    - Touch-friendly button sizes
    - Media queries
  - **Kabul Kriterleri**:
    - Mobilde düzgün görünüyor
    - Tablet'te düzgün görünüyor
    - Butonlar dokunulabilir boyutta
  - **Tahmini Süre**: 2 saat

- [ ] **TASK-021**: Loading states ve animasyonlar ekle
  - **Kategori**: Frontend
  - **Öncelik**: Düşük
  - **Bağımlılıklar**: TASK-018
  - **Açıklama**:
    - Export sırasında loading indicator
    - Smooth transitions
    - Button click animations
    - Tool change animations
  - **Kabul Kriterleri**:
    - Loading states görünüyor
    - Animasyonlar smooth
  - **Tahmini Süre**: 1 saat

### 10. Performans ve Optimizasyon

- [ ] **TASK-022**: Canvas rendering optimizasyonu

  - **Kategori**: Backend
  - **Öncelik**: Orta
  - **Bağımlılıklar**: TASK-004
  - **Açıklama**:
    - requestAnimationFrame kullan
    - Debounce mousemove events
    - Optimize stroke rendering
    - Memory leak kontrolü
  - **Kabul Kriterleri**:
    - 60 FPS çizim
    - Smooth performance
    - Memory leak yok
  - **Tahmini Süre**: 2 saat

- [ ] **TASK-023**: LocalStorage ile ayar kaydetme
  - **Kategori**: Backend
  - **Öncelik**: Düşük
  - **Bağımlılıklar**: TASK-010, TASK-012
  - **Açıklama**:
    - Son kullanılan tool'u kaydet
    - Son kullanılan rengi kaydet
    - Son fırça boyutunu kaydet
    - Sayfa yüklendiğinde yükle
  - **Kabul Kriterleri**:
    - Ayarlar kaydediliyor
    - Sayfa yenilendiğinde yükleniyor
  - **Tahmini Süre**: 1 saat

### 11. Test ve Dokümantasyon

- [ ] **TASK-024**: Temel testleri yaz

  - **Kategori**: Testing
  - **Öncelik**: Orta
  - **Bağımlılıklar**: Tüm görevler
  - **Açıklama**:
    - Canvas çizim fonksiyonları test et
    - Tool switching test et
    - Undo fonksiyonu test et
    - Export fonksiyonu test et
  - **Kabul Kriterleri**:
    - Testler yazıldı
    - Testler geçiyor
  - **Tahmini Süre**: 2 saat

- [ ] **TASK-025**: Kod dokümantasyonu ve yorumlar
  - **Kategori**: Documentation
  - **Öncelik**: Düşük
  - **Bağımlılıklar**: Tüm görevler
  - **Açıklama**:
    - Fonksiyonlara JSDoc yorumları ekle
    - Complex logic'e açıklamalar ekle
    - README'yi güncelle
    - Code comments ekle
  - **Kabul Kriterleri**:
    - Tüm fonksiyonlar dokümante
    - Kod okunabilir
  - **Tahmini Süre**: 1 saat

---

## İlerleme Takibi

### Tamamlanan Görevler

- Henüz tamamlanan görev yok

### Devam Eden Görevler

- Henüz başlanan görev yok

### Bloklu Görevler

- Henüz bloklu görev yok

---

## Notlar

- Görevler sırasıyla işlenmelidir
- Bağımlılıklar dikkate alınmalıdır
- Her görev tamamlandığında bu dosya güncellenmelidir
- Görevler arasında test yapılmalıdır
