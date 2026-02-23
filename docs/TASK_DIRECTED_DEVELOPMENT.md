# Task-Directed Development (Görev Yönelimli Geliştirme) Metodolojisi

## Genel Bakış

Task-Directed Development, AI destekli yazılım geliştirmede kullanılan sistematik bir metodolojidir. Bu metodoloji, "Vibe Coding"in profesyonel versiyonu olarak bilinir ve rastgele kod yazmak yerine, planlı ve yapılandırılmış bir yaklaşım sunar.

## İş Akışı Mimarisi

### PRD → Task → Code Süreci

```
┌─────────────┐      ┌──────────────┐      ┌─────────────┐
│     PRD     │ ───> │  Task List   │ ───> │    Code     │
│  Oluşturma  │      │  Oluşturma   │      │  İşleme     │
└─────────────┘      └──────────────┘      └─────────────┘
     Adım 1              Adım 2               Adım 3
```

### Neden Agent Mode'dan Daha Verimli?

#### 1. **Yapı ve Planlama**

- **Agent Mode**: Rastgele chatleşme, belirsiz hedefler
- **Task-Directed**: Net plan, ölçülebilir hedefler

#### 2. **Proje Bütünlüğü**

- **Agent Mode**: Parça parça kod, tutarsızlık riski
- **Task-Directed**: Bütünsel yaklaşım, tutarlı mimari

#### 3. **Hata Oranı**

- **Agent Mode**: Yüksek hata riski, eksik bağımlılıklar
- **Task-Directed**: Düşük hata riski, bağımlılık yönetimi

#### 4. **İlerleme Takibi**

- **Agent Mode**: Belirsiz ilerleme, ne kadar kaldığı belli değil
- **Task-Directed**: Net ilerleme, tamamlanan görevler görünür

#### 5. **Junior Developer Benzeri Çalışma**

- **Agent Mode**: AI kendi kararlarını verir, kontrol zor
- **Task-Directed**: Sen yönetirsin, AI sadece görevleri yerine getirir

## Metodolojinin Üç Aşaması

### Aşama 1: PRD Oluşturma (create_prd.mdc)

**Amaç**: Projenin tam bir planını oluşturmak

**Süreç**:

1. Kullanıcıdan gereksinimleri topla
2. PRD_TEMPLATE.md şablonunu kullan
3. Detaylı PRD dokümanı oluştur
4. Tüm bölümleri doldur (User Stories, Tech Stack, DB Schema vb.)

**Çıktı**: `docs/PRD.md` dosyası

**Faydaları**:

- Projenin tamamını görürsün
- Teknik kararları önceden verirsin
- Eksiklikleri erken fark edersin

### Aşama 2: Görev Listesi Oluşturma (generate_tasks.mdc)

**Amaç**: PRD'yi yürütülebilir görevlere dönüştürmek

**Süreç**:

1. PRD'yi analiz et
2. Her kullanıcı hikayesini görevlere böl
3. Bağımlılıkları belirle
4. Öncelik sırası ver
5. Görevleri kategorilere ayır

**Çıktı**: `docs/TASKS.md` dosyası

**Görev Formatı**:

- Görev ID
- Kategori (Backend/Frontend/Setup vb.)
- Öncelik (Yüksek/Orta/Düşük)
- Bağımlılıklar
- Açıklama
- Kabul Kriterleri
- Tahmini Süre

**Faydaları**:

- Her görev net ve ölçülebilir
- Sıralama ve bağımlılıklar belli
- İlerleme takibi kolay

### Aşama 3: Görev İşleme (process_tasks.mdc)

**Amaç**: Görevleri sırasıyla kodlamak

**Süreç**:

1. Görev listesini yükle
2. Bağımlılıkları kontrol et
3. İlk görevi seç
4. Görevi analiz et ve planla
5. Kodu yaz
6. Test et ve doğrula
7. Görevi tamamlandı olarak işaretle
8. Sonraki göreve geç

**Faydaları**:

- Sistematik ilerleme
- Her görev tamamlandığında kontrol
- Hata riski düşük

## Cursor Kuralları (.mdc Dosyaları)

### Dosya Yapısı

```
.cursor/rules/
├── create_prd.mdc      # PRD oluşturma kuralı
├── generate_tasks.mdc  # Görev listesi oluşturma kuralı
└── process_tasks.mdc   # Görev işleme kuralı
```

### Kural Dosyalarının Özellikleri

Her `.mdc` dosyası:

- **YAML Frontmatter**: Description ve alwaysApply ayarları
- **Net Talimatlar**: AI'ya ne yapması gerektiğini söyler
- **Örnekler**: Kullanım senaryoları içerir
- **Doğrulama**: Her adımda kontrol noktaları

## Uygulama Adımları

### Adım 1: Proje Kurulumu

1. Yeni bir proje klasörü oluştur
2. Cursor kurallarını ekle (`.cursor/rules/` klasörü)
3. `docs/` klasörünü oluştur

### Adım 2: İlk Prompt

Cursor'da şu şekilde başla:

```
"Epen adında bir not alma uygulaması yapmak istiyorum.
Task-Directed Development metodolojisini kullanarak başlayalım.
Önce PRD oluştur."
```

### Adım 3: PRD Oluşturma

AI, `create_prd.mdc` kuralını kullanarak:

- Gerekli soruları sorar
- PRD_TEMPLATE.md şablonunu kullanır
- `docs/EPEN_PRD.md` dosyasını oluşturur

### Adım 4: Görev Listesi Oluşturma

PRD tamamlandıktan sonra:

```
"PRD tamamlandı. Şimdi görev listesi oluştur."
```

AI, `generate_tasks.mdc` kuralını kullanarak:

- PRD'yi analiz eder
- Görevleri oluşturur
- `docs/TASKS.md` dosyasını oluşturur

### Adım 5: Görev İşleme

Görev listesi hazır olduğunda:

```
"Görevleri işlemeye başla. İlk görevden başla."
```

AI, `process_tasks.mdc` kuralını kullanarak:

- Görevleri sırasıyla işler
- Her görevi tamamladığında işaretler
- İlerlemeyi raporlar

## Best Practices

### 1. PRD Oluştururken

- ✅ Tüm bölümleri doldur
- ✅ Belirsizlikleri netleştir
- ✅ Teknik kararları erken ver
- ❌ Acele etme, detaylı ol

### 2. Görev Listesi Oluştururken

- ✅ Görevleri küçük parçalara böl (1-4 saat)
- ✅ Bağımlılıkları doğru belirle
- ✅ Öncelik sırasına dikkat et
- ❌ Çok büyük görevler oluşturma

### 3. Görev İşlerken

- ✅ Bir seferde bir görev
- ✅ Her görevi test et
- ✅ Görevleri atlama
- ❌ Paralel görevlere geçme (bağımlılık yoksa)

## Avantajlar

### 1. Kontrol

- Sen projeyi yönetirsin
- AI sadece görevleri yerine getirir
- Her adımda onay verebilirsin

### 2. Tutarlılık

- Proje baştan sona tutarlı
- Mimari kararlar önceden verilmiş
- Kod kalitesi korunur

### 3. Verimlilik

- Zaman kaybı azalır
- Hata oranı düşer
- İlerleme görünür

### 4. Öğrenme

- Proje yapısını anlarsın
- Her adımı görürsün
- Deneyim kazanırsın

## Örnek Senaryo

### Senaryo: Epen Not Alma Uygulaması

**Adım 1 - PRD Oluşturma**:

```
Kullanıcı: "Epen adında bir not alma uygulaması için PRD oluştur"
AI: [create_prd.mdc kuralını kullanarak PRD oluşturur]
Çıktı: docs/EPEN_PRD.md
```

**Adım 2 - Görev Listesi**:

```
Kullanıcı: "Görev listesi oluştur"
AI: [generate_tasks.mdc kuralını kullanarak görevleri oluşturur]
Çıktı: docs/TASKS.md (30 görev)
```

**Adım 3 - Görev İşleme**:

```
Kullanıcı: "İlk görevi işle"
AI: [process_tasks.mdc kuralını kullanarak TASK-001'i işler]
Çıktı: Proje kurulumu tamamlandı ✅

Kullanıcı: "Devam et"
AI: [TASK-002'yi işler]
Çıktı: Veritabanı şeması oluşturuldu ✅

... ve böyle devam eder
```

## Sonuç

Task-Directed Development metodolojisi, AI'yı rastgele kod yazan bir araçtan, senin yönetimindeki sistematik bir geliştiriciye dönüştürür. Bu yaklaşım:

- ✅ Proje bütünlüğünü sağlar
- ✅ Hata oranını düşürür
- ✅ İlerlemeyi görünür kılar
- ✅ Kontrolü sana verir

**Unutma**: Bu metodoloji, AI'yı yönetmek için bir araçtır. Sen proje yöneticisisin, AI ise görevleri yerine getiren junior geliştiricidir.
