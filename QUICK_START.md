# Hızlı Başlangıç Kılavuzu - Epen Uygulaması

Bu kılavuz, Task-Directed Development metodolojisini kullanarak Epen uygulamasını geliştirmeye başlamanız için adım adım talimatlar içerir.

## 🎯 Başlangıç Adımları

### Adım 1: PRD Oluşturma

Cursor editöründe şu komutu kullanın:

```
"Epen adında bir not alma uygulaması yapmak istiyorum.
Task-Directed Development metodolojisini kullanarak başlayalım.
Önce PRD oluştur."
```

**Ne Olacak?**

- AI, `create_prd.mdc` kuralını kullanacak
- Size gerekli soruları soracak
- `PRD_TEMPLATE.md` şablonunu kullanarak detaylı bir PRD oluşturacak
- PRD dosyası `docs/EPEN_PRD.md` olarak kaydedilecek

**Örnek Sorular:**

- Projenin amacı nedir?
- Hedef kitle kimler?
- Hangi özellikler olmalı?
- Teknik tercihleriniz nelerdir?

### Adım 2: Görev Listesi Oluşturma

PRD tamamlandıktan sonra:

```
"PRD tamamlandı. Şimdi görev listesi oluştur."
```

**Ne Olacak?**

- AI, `generate_tasks.mdc` kuralını kullanacak
- PRD'yi analiz edecek
- Her kullanıcı hikayesini görevlere bölecek
- Bağımlılıkları belirleyecek
- Görev listesi `docs/TASKS.md` olarak kaydedilecek

**Görev Formatı:**

- Görev ID (TASK-001, TASK-002, vb.)
- Kategori (Backend/Frontend/Setup/Integration/Polish)
- Öncelik (Yüksek/Orta/Düşük)
- Bağımlılıklar
- Detaylı açıklama
- Kabul kriterleri
- Tahmini süre

### Adım 3: Görev İşleme

Görev listesi hazır olduğunda:

```
"Görevleri işlemeye başla. İlk görevden başla."
```

**Ne Olacak?**

- AI, `process_tasks.mdc` kuralını kullanacak
- Görevleri sırasıyla işleyecek
- Her görevi tamamladığında `docs/TASKS.md` dosyasını güncelleyecek
- İlerlemeyi size raporlayacak

**Her Görev İçin:**

1. Görev analizi
2. Planlama
3. Kod yazma
4. Test ve doğrulama
5. Görev tamamlama işaretleme

## 📋 Örnek İş Akışı

### Senaryo: İlk Görevler

```
Sen: "İlk görevi işle"
AI: "TASK-001: Proje kurulumu - Next.js projesi oluşturuluyor..."
     [Kod yazıyor]
     "✅ TASK-001 tamamlandı. Sonraki görev: TASK-002"

Sen: "Devam et"
AI: "TASK-002: Veritabanı şeması oluşturuluyor..."
     [Kod yazıyor]
     "✅ TASK-002 tamamlandı. Sonraki görev: TASK-003"
```

## 🎨 Cursor Kurallarını Kullanma

### Manuel Kural Aktivasyonu

Eğer AI otomatik olarak kuralları kullanmazsa, şu şekilde yönlendirebilirsiniz:

```
"create_prd.mdc kuralını kullanarak PRD oluştur"
```

veya

```
"generate_tasks.mdc kuralını kullanarak görev listesi oluştur"
```

veya

```
"process_tasks.mdc kuralını kullanarak görevleri işle"
```

## 📊 İlerleme Takibi

Görevlerin durumunu kontrol etmek için:

```
"Görev listesini göster"
```

veya

```
"Kaç görev tamamlandı?"
```

## 🔄 Görev Güncelleme

Eğer bir görevi manuel olarak güncellemek isterseniz:

1. `docs/TASKS.md` dosyasını açın
2. İlgili görevi bulun
3. `- [ ]` yerine `- [x]` yapın
4. Notlar ekleyin

## ⚠️ Sorun Giderme

### AI Kuralı Kullanmıyor

```
"create_prd.mdc kuralını kullan"
```

### Görev Atlandı

```
"TASK-005'i atladın, önce onu tamamla"
```

### Bağımlılık Hatası

```
"TASK-010'in bağımlılıkları tamamlanmamış, önce bağımlılıkları kontrol et"
```

## 📚 Daha Fazla Bilgi

- [Task-Directed Development Metodolojisi](./docs/TASK_DIRECTED_DEVELOPMENT.md)
- [PRD Şablonu](./docs/PRD_TEMPLATE.md)
- [Cursor Kuralları](./.cursor/rules/)

## 🎓 İpuçları

1. **Sabırlı Olun**: Her görev adım adım tamamlanmalı
2. **Kontrol Edin**: Her görevden sonra kodu kontrol edin
3. **İletişim**: AI ile net iletişim kurun
4. **Dokümantasyon**: PRD ve görev listesini düzenli güncelleyin

## 🚀 Başarılı Geliştirme!

Task-Directed Development metodolojisi ile projenizi sistematik bir şekilde geliştirebilirsiniz. Her adımda kontrol sizde, AI ise görevleri yerine getiren junior geliştiriciniz.
