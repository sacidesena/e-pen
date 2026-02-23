# Task-Directed Development Workflow Guide

Bu doküman, E-Pen Drawing Application projesinde Task-Directed Development metodolojisini nasıl uygulayacağınızı adım adım açıklar.

## 📋 Genel Bakış

Task-Directed Development üç ana aşamadan oluşur:

1. **PRD Oluşturma** → Proje gereksinimlerini belirleme
2. **Görev Listesi Oluşturma** → PRD'yi yürütülebilir görevlere dönüştürme
3. **Görev İşleme** → Görevleri sırasıyla kodlama

## 🎯 Aşama 1: PRD Oluşturma

### Ne Zaman Kullanılır?

- Yeni bir projeye başlarken
- Mevcut projeye yeni özellik eklerken
- Proje gereksinimleri değiştiğinde

### Nasıl Kullanılır?

#### Cursor'da Komut:

```
"E-Pen Drawing Application için PRD oluştur"
```

veya

```
"create_prd.mdc kuralını kullanarak PRD oluştur"
```

### Süreç:

1. **AI Sorular Sorar:**

   - Projenin amacı nedir?
   - Hedef kitle kimler?
   - Hangi özellikler olmalı?
   - Teknik tercihler nelerdir?

2. **AI PRD Oluşturur:**

   - `PRD_TEMPLATE.md` şablonunu kullanır
   - Tüm bölümleri doldurur
   - `PRD.md` dosyasını oluşturur

3. **PRD Kontrol Edilir:**
   - Tüm bölümler doldurulmuş mu?
   - Kullanıcı hikayeleri net mi?
   - Teknik stack tutarlı mı?

### Çıktı:

- `PRD.md` dosyası (tam dokümantasyon)

---

## 🎯 Aşama 2: Görev Listesi Oluşturma

### Ne Zaman Kullanılır?

- PRD tamamlandıktan sonra
- PRD güncellendiğinde (yeni özellikler eklendiğinde)

### Nasıl Kullanılır?

#### Cursor'da Komut:

```
"PRD.md dosyasından görev listesi oluştur"
```

veya

```
"generate_tasks.mdc kuralını kullanarak görev listesi oluştur"
```

### Süreç:

1. **AI PRD'yi Analiz Eder:**

   - Tüm kullanıcı hikayelerini okur
   - Teknik gereksinimleri belirler
   - Bağımlılıkları tespit eder

2. **AI Görevleri Oluşturur:**

   - Her kullanıcı hikayesini görevlere böler
   - Görevleri kategorilere ayırır (Setup, Backend, Frontend, vb.)
   - Bağımlılıkları belirler
   - Öncelik sırası verir

3. **Görev Listesi Kontrol Edilir:**
   - Tüm PRD gereksinimleri görevlere dönüştürülmüş mü?
   - Görevler yeterince küçük mü? (1-4 saat)
   - Bağımlılıklar doğru mu?

### Çıktı:

- `TASKS.md` dosyası (detaylı görev listesi)

---

## 🎯 Aşama 3: Görev İşleme

### Ne Zaman Kullanılır?

- Görev listesi hazır olduğunda
- Kodlamaya başlamak istediğinizde

### Nasıl Kullanılır?

#### Cursor'da Komut:

```
"TASKS.md dosyasındaki görevleri işlemeye başla. İlk görevden başla."
```

veya

```
"process_tasks.mdc kuralını kullanarak görevleri işle"
```

### Süreç:

1. **AI Görev Listesini Yükler:**

   - `TASKS.md` dosyasını okur
   - Tamamlanmamış görevleri listeler
   - Bağımlılıkları kontrol eder

2. **AI İlk Görevi Seçer:**

   - Bağımlılığı olmayan görevi seçer
   - Yüksek öncelikli görevi seçer
   - Kategori sırasına göre seçer

3. **AI Görevi İşler:**

   - Görevi analiz eder
   - Planlama yapar
   - Kodu yazar
   - Test eder ve doğrular

4. **AI Görevi Tamamlar:**

   - `TASKS.md` dosyasında görevi `[x]` olarak işaretler
   - Tamamlanma tarihini ekler
   - Notlar ekler (varsa)

5. **AI Sonraki Göreve Geçer:**
   - Bir sonraki görevi seçer
   - Süreci tekrarlar

### Her Görev İçin AI Yapar:

```
1. Görev Analizi
   ↓
2. Planlama
   ↓
3. Kod Yazma
   ↓
4. Test ve Doğrulama
   ↓
5. Görev Tamamlama İşaretleme
```

### Çıktı:

- Kod implementasyonu
- Güncellenmiş `TASKS.md` dosyası

---

## 🔄 Görev Güncelleme

### Manuel Görev Güncelleme

Eğer bir görevi manuel olarak güncellemek isterseniz:

1. `TASKS.md` dosyasını açın
2. İlgili görevi bulun
3. `- [ ]` yerine `- [x]` yapın
4. Notlar ekleyin:

```markdown
- [x] **TASK-001**: Proje yapısını oluştur ✅
  - **Tamamlanma Tarihi**: 2026-01-29
  - **Notlar**: Vite yapılandırması eklendi
```

---

## 📊 İlerleme Takibi

### Görev Durumunu Kontrol Etme

Cursor'da şu komutları kullanabilirsiniz:

```
"Kaç görev tamamlandı?"
```

```
"Görev listesini göster"
```

```
"Hangi görevler kaldı?"
```

### İlerleme Raporu

AI her 3-5 görev tamamlandığında otomatik olarak:

- Tamamlanan görev sayısını bildirir
- Kalan görevleri hatırlatır
- Sonraki adımları önerir

---

## ⚠️ Sorun Giderme

### AI Kuralı Kullanmıyor

**Sorun**: AI otomatik olarak kuralı kullanmıyor

**Çözüm**: Manuel olarak yönlendirin:

```
"create_prd.mdc kuralını kullan"
```

### Görev Atlandı

**Sorun**: AI bir görevi atladı

**Çözüm**:

```
"TASK-005'i atladın, önce onu tamamla"
```

### Bağımlılık Hatası

**Sorun**: AI bağımlılıkları göz ardı etti

**Çözüm**:

```
"TASK-010'in bağımlılıkları tamamlanmamış, önce bağımlılıkları kontrol et"
```

### Görev Çok Büyük

**Sorun**: Bir görev çok büyük ve karmaşık

**Çözüm**:

```
"TASK-015 çok büyük, onu daha küçük görevlere böl"
```

---

## 🎓 Best Practices

### 1. PRD Oluştururken

- ✅ Tüm bölümleri doldurun
- ✅ Belirsizlikleri netleştirin
- ✅ Teknik kararları erken verin
- ❌ Acele etmeyin, detaylı olun

### 2. Görev Listesi Oluştururken

- ✅ Görevleri küçük parçalara bölün (1-4 saat)
- ✅ Bağımlılıkları doğru belirleyin
- ✅ Öncelik sırasına dikkat edin
- ❌ Çok büyük görevler oluşturmayın

### 3. Görev İşlerken

- ✅ Bir seferde bir görev
- ✅ Her görevi test edin
- ✅ Görevleri atlamayın
- ✅ Her görevden sonra kontrol edin
- ❌ Paralel görevlere geçmeyin (bağımlılık yoksa)

---

## 📝 Örnek Senaryo

### Senaryo: E-Pen Uygulaması Geliştirme

#### Adım 1: PRD Oluşturma

```
Sen: "E-Pen Drawing Application için PRD oluştur"
AI: [create_prd.mdc kuralını kullanarak PRD oluşturur]
     "PRD.md dosyası oluşturuldu. 18 bölüm içeriyor."
```

#### Adım 2: Görev Listesi Oluşturma

```
Sen: "Görev listesi oluştur"
AI: [generate_tasks.mdc kuralını kullanarak görevleri oluşturur]
     "TASKS.md dosyası oluşturuldu. 25 görev içeriyor."
```

#### Adım 3: Görev İşleme

```
Sen: "İlk görevi işle"
AI: "TASK-001: Proje yapısını oluştur - Başlıyorum..."
     [Kod yazıyor]
     "✅ TASK-001 tamamlandı. Sonraki görev: TASK-002"

Sen: "Devam et"
AI: "TASK-002: Temel HTML yapısını oluştur - Başlıyorum..."
     [Kod yazıyor]
     "✅ TASK-002 tamamlandı. Sonraki görev: TASK-003"

... ve böyle devam eder
```

---

## 🚀 Hızlı Başlangıç Komutları

### Yeni Proje İçin:

```
"Task-Directed Development metodolojisini kullanarak [proje adı] için PRD oluştur"
```

### Görev Listesi İçin:

```
"PRD.md'den görev listesi oluştur"
```

### Kodlamaya Başlamak İçin:

```
"Görevleri işlemeye başla"
```

### Belirli Bir Görev İçin:

```
"TASK-010'i işle"
```

---

## 📚 İlgili Dosyalar

- **PRD.md**: Proje gereksinim dokümanı
- **TASKS.md**: Görev listesi ve takibi
- **PRD_TEMPLATE.md**: PRD şablonu
- **.cursor/rules/**: Cursor kural dosyaları

---

## 💡 İpuçları

1. **Sabırlı Olun**: Her görev adım adım tamamlanmalı
2. **Kontrol Edin**: Her görevden sonra kodu kontrol edin
3. **İletişim**: AI ile net iletişim kurun
4. **Dokümantasyon**: PRD ve görev listesini düzenli güncelleyin
5. **Test**: Her görevden sonra test edin

---

## 🎉 Başarılı Geliştirme!

Task-Directed Development metodolojisi ile projenizi sistematik bir şekilde geliştirebilirsiniz. Her adımda kontrol sizde, AI ise görevleri yerine getiren junior geliştiriciniz.

**Unutmayın**: Bu metodoloji, AI'yı yönetmek için bir araçtır. Sen proje yöneticisisin, AI ise görevleri yerine getiren junior geliştiricidir.
