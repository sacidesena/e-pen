# PRD Şablonu - Product Requirements Document

Bu şablon, Task-Directed Development metodolojisinde kullanılmak üzere hazırlanmıştır.

---

# [Proje Adı] - Product Requirements Document

**Versiyon**: 1.0  
**Tarih**: [Tarih]  
**Hazırlayan**: [İsim]

---

## 1. Proje Özeti

### 1.1 Proje Adı

[Proje adını buraya yaz]

### 1.2 Kısa Açıklama

[Projenin ne olduğunu 2-3 cümleyle açıkla]

### 1.3 Proje Amacı

[Bu projenin neden yapıldığını, hangi problemi çözdüğünü açıkla]

---

## 2. Hedef Kitle

### 2.1 Birincil Kullanıcılar

- [Kullanıcı tipi 1]: [Açıklama]
- [Kullanıcı tipi 2]: [Açıklama]

### 2.2 İkincil Kullanıcılar

- [Kullanıcı tipi 3]: [Açıklama]

### 2.3 Kullanıcı Personası

- **Ad**: [Persona adı]
- **Yaş**: [Yaş aralığı]
- **Teknik Seviye**: [Başlangıç/Orta/İleri]
- **İhtiyaçlar**: [Ne istiyorlar?]
- **Zorluklar**: [Hangi sorunları yaşıyorlar?]

---

## 3. Kullanıcı Hikayeleri (User Stories)

Her özellik için "As a... I want... So that..." formatını kullan:

### 3.1 Kimlik Doğrulama

- **US-001**: As a user, I want to register with email and password, so that I can create an account
- **US-002**: As a user, I want to login with my credentials, so that I can access my account
- **US-003**: As a user, I want to logout, so that I can secure my session

### 3.2 [Özellik Kategorisi]

- **US-XXX**: [Kullanıcı hikayesi]

---

## 4. Teknik Stack

### 4.1 Frontend

- **Framework**: [React/Vue/Angular/Next.js vb.]
- **Dil**: [TypeScript/JavaScript]
- **State Management**: [Redux/Zustand/Context API vb.]
- **Styling**: [CSS/Tailwind/Material-UI vb.]
- **Routing**: [React Router/Next.js Router vb.]
- **Build Tool**: [Vite/Webpack/Next.js vb.]

### 4.2 Backend

- **Runtime**: [Node.js/Python/Go vb.]
- **Framework**: [Express/FastAPI/Gin vb.]
- **Dil**: [JavaScript/TypeScript/Python/Go vb.]
- **ORM/ODM**: [Prisma/Sequelize/Mongoose vb.]

### 4.3 Veritabanı

- **Tür**: [PostgreSQL/MySQL/MongoDB/SQLite vb.]
- **Hosting**: [Local/Cloud/Self-hosted]

### 4.4 Kimlik Doğrulama

- **Yöntem**: [JWT/Session/OAuth vb.]
- **Kütüphane**: [Passport.js/Auth0/Firebase Auth vb.]

### 4.5 Deployment & Hosting

- **Frontend**: [Vercel/Netlify/GitHub Pages vb.]
- **Backend**: [Railway/Render/Heroku/AWS vb.]
- **Veritabanı**: [Supabase/PlanetScale/MongoDB Atlas vb.]

### 4.6 Diğer Araçlar

- **Version Control**: Git
- **Package Manager**: [npm/yarn/pnpm]
- **Testing**: [Jest/Vitest/Cypress vb.]
- **Linting**: [ESLint/Prettier]

---

## 5. UI/UX Gereksinimleri

### 5.1 Tasarım Prensipleri

- **Stil**: [Modern/Minimalist/Corporate vb.]
- **Renk Paleti**:
  - Primary: [Renk kodu]
  - Secondary: [Renk kodu]
  - Accent: [Renk kodu]
  - Background: [Renk kodu]
  - Text: [Renk kodu]

### 5.2 Responsive Tasarım

- **Mobil**: [320px - 768px]
- **Tablet**: [768px - 1024px]
- **Desktop**: [1024px+]

### 5.3 Temel Bileşenler

- [ ] Navigation Bar
- [ ] Sidebar
- [ ] Button Components
- [ ] Form Components
- [ ] Modal/Dialog
- [ ] Toast Notifications
- [ ] Loading States

### 5.4 Kullanıcı Deneyimi

- **Yükleme Süreleri**: [Hedef süre]
- **Animasyonlar**: [Evet/Hayır, hangi animasyonlar?]
- **Erişilebilirlik**: [WCAG standartlarına uyum]

---

## 6. Veritabanı Şeması

### 6.1 Tablolar/Koleksiyonlar

#### Users Tablosu

```sql
- id: UUID (Primary Key)
- email: String (Unique, Required)
- password_hash: String (Required)
- name: String
- created_at: DateTime
- updated_at: DateTime
```

#### [Diğer Tablolar]

```sql
- [Alan adı]: [Veri tipi] ([Kısıtlamalar])
```

### 6.2 İlişkiler

- Users → [Tablo]: [One-to-Many/Many-to-Many]
- [Tablo] → [Tablo]: [İlişki tipi]

### 6.3 Indexler

- [Hangi alanlar indexlenecek?]

---

## 7. API Gereksinimleri

### 7.1 Authentication Endpoints

- `POST /api/auth/register` - Kullanıcı kaydı
- `POST /api/auth/login` - Giriş yapma
- `POST /api/auth/logout` - Çıkış yapma
- `GET /api/auth/me` - Mevcut kullanıcı bilgisi

### 7.2 [Özellik] Endpoints

- `GET /api/[resource]` - Liste getir
- `GET /api/[resource]/:id` - Tekil kayıt getir
- `POST /api/[resource]` - Yeni kayıt oluştur
- `PUT /api/[resource]/:id` - Kayıt güncelle
- `DELETE /api/[resource]/:id` - Kayıt sil

### 7.3 Request/Response Formatları

```json
// Request Örneği
{
  "field1": "value1",
  "field2": "value2"
}

// Response Örneği
{
  "success": true,
  "data": {},
  "message": "İşlem başarılı"
}
```

### 7.4 Hata Yönetimi

- **400**: Bad Request
- **401**: Unauthorized
- **403**: Forbidden
- **404**: Not Found
- **500**: Internal Server Error

---

## 8. Güvenlik Gereksinimleri

### 8.1 Kimlik Doğrulama

- [JWT/Session tabanlı kimlik doğrulama]
- [Şifre hashleme yöntemi: bcrypt/argon2]

### 8.2 Yetkilendirme

- [Role-based access control]
- [Permission sistemi]

### 8.3 Veri Güvenliği

- [HTTPS zorunluluğu]
- [SQL Injection koruması]
- [XSS koruması]
- [CSRF koruması]

### 8.4 Gizlilik

- [Kişisel veri koruma]
- [GDPR uyumluluğu]

---

## 9. Performans Hedefleri

### 9.1 Sayfa Yükleme Süreleri

- **İlk Yükleme**: [X] saniye altında
- **Sayfa Geçişleri**: [X] saniye altında
- **API Yanıt Süreleri**: [X] ms altında

### 9.2 Optimizasyon

- [Code splitting]
- [Lazy loading]
- [Image optimization]
- [Caching stratejisi]

---

## 10. Bağımlılıklar ve Entegrasyonlar

### 10.1 Harici Servisler

- [API servisleri]
- [Third-party kütüphaneler]

### 10.2 Entegrasyonlar

- [Payment gateway]
- [Email service]
- [File storage]

---

## 11. Test Stratejisi

### 11.1 Unit Tests

- [Hangi bileşenler test edilecek?]

### 11.2 Integration Tests

- [Hangi entegrasyonlar test edilecek?]

### 11.3 E2E Tests

- [Hangi kullanıcı akışları test edilecek?]

---

## 12. Deployment ve DevOps

### 12.1 CI/CD Pipeline

- [GitHub Actions/GitLab CI/Jenkins vb.]

### 12.2 Environment Variables

- [Gerekli environment değişkenleri]

### 12.3 Monitoring

- [Logging stratejisi]
- [Error tracking: Sentry vb.]

---

## 13. Dokümantasyon Gereksinimleri

- [ ] README.md
- [ ] API Dokümantasyonu
- [ ] Kullanıcı Kılavuzu
- [ ] Developer Guide

---

## 14. Başarı Kriterleri

- [ ] Tüm kullanıcı hikayeleri tamamlandı
- [ ] Performans hedefleri karşılandı
- [ ] Güvenlik testleri geçildi
- [ ] Responsive tasarım tüm cihazlarda çalışıyor
- [ ] Dokümantasyon tamamlandı

---

## 15. Notlar ve Varsayımlar

- [Ek notlar]
- [Varsayımlar]
- [Gelecekte eklenebilecek özellikler]

---

## 16. Referanslar

- [İlgili dokümanlar]
- [Tasarım dosyaları]
- [Inspirasyon kaynakları]
