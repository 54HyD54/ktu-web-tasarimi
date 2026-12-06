# Karadeniz Teknik Üniversitesi (KTÜ) Resmî Web Sitesi Tasarım Projesi

Bu proje; **Web Tasarımı** dersi kapsamında Karadeniz Teknik Üniversitesi (KTÜ) için modern, semantik ve tam responsive (mobil uyumlu) olarak sıfırdan geliştirilmiş web arayüzü çalışmasıdır.

---

## 👥 Grup ve Proje Bilgileri

- **Grup No:** Grup - 2
- **Proje Adı:** KTÜ Resmî Web Sitesi Yeniden Tasarımı
- **Teslim Tarihi:** 07.12.2026
- **GitHub Deposu (Repository):** `https://github.com/54HyD54/ktu-web-tasarimi`
- **GitHub Pages Canlı Yayın:** `https://54HyD54.github.io/ktu-web-tasarimi/`

### 👨‍💻 Grup Üyeleri ve Görev Dağılımı

| Öğrenci No | Adı Soyadı | Projedeki Görevi / Katkısı |
| :--- | :--- | :--- |
| **[445267]** | [Hasan Yağız Demir] | Ana sayfa (`index.html`), Hero video kurgusu, responsive navigasyon |
| **[445235]** | [Gazi Coşkunarslan] | Kurumsal Tanıtım / Tarihçe sayfası (`tarihce.html`), zaman çizelgesi |
| **[445213]** | [Enes Tüz] | Haberler & Duyurular sayfası (`haberler.html`), filtreleme ve arama JS |
|('iletisim.html') **sayfası antigravity tarafından yardım alınarak oluşturuldu**|

---

## 📂 Klasör ve Dosya Yapısı

Proje yönergesinde belirtilen standartlara (Madde 8) tam uyumlu olarak organize edilmiştir:

```text
├── index.html          # Ana Sayfa (Header, Hero Video, Hızlı Erişim, Sayılar, Haberler, Fakülteler, Kampüs Yaşamı, Footer)
├── tarihce.html        # 1. Alt Sayfa: Kurumsal Tanıtım / Tarihçe (Zaman Çizelgesi, Rektör Mesajı, Misyon-Vizyon)
├── haberler.html       # 2. Alt Sayfa: Liste Türü (Duyurular, Etkinlik Takvimi, Kategori Filtreleme, Canlı Arama)
├── iletisim.html       # 3. Alt Sayfa: Form Türü (İletişim Formu, Kampüs Ulaşımı, Santral Rehberi, SSS Akordiyon)
├── css/
│   └── style.css       # Tüm projenin harici CSS stilleri (CSS Variables, Flexbox, CSS Grid, Tam Responsive)
├── js/
│   └── main.js         # Etkileşimler (Mobil menü, arama/filtreleme, SSS akordiyonu, form geri bildirimi)
├── img/
│   └── unnamed.png  # KTÜ resmî logosu
├── video/
│   └── hero.mp4        # Ana sayfa arka plan hero videosu (25 MB altı yerel video dosyası)
└── README.md           # Proje belgelendirme ve sunum dokümanı
```

---

## 🚀 Proje Kapsamı ve Sayfa Özellikleri

### 1. Ana Sayfa (`index.html`)
- **Zorunlu Header:** KTÜ amblemi, kurumsal logo, responsive menü ve çok seviyeli açılır menü (dropdown).
- **Zorunlu Hero Video:** Arka planda sessiz ve döngüsel oynayan (`autoplay muted loop playsinline`) video alanı, üzerine yerleştirilmiş yüksek kontrastlı degrade filtre (overlay) ve okunaklı kurumsal başlık, alt metin ve çağrı butonları.
- **Seçmeli Bölüm 1 (Hızlı Erişim):** Öğrenci Bilgi Sistemi (BYS), Kütüphane, Akademik Takvim, Yemek Listesi, E-Posta, UZEM.
- **Seçmeli Bölüm 2 (Sayılarla KTÜ):** 1955 kuruluş yılı, 35.000+ öğrenci, 2.250+ akademisyen, 235.000+ mezun istatistik kartları.
- **Seçmeli Bölüm 3 (Haberler Vitrini):** Öne çıkan güncel araştırmalar, teknoloji haberleri ve duyurular.
- **Seçmeli Bölüm 4 (Fakülteler Vitrini):** Mühendislik, Tıp & Farabi, Deniz Bilimleri, Orman, Mimarlık, İİBF odak alanları.
- **Seçmeli Bölüm 5 (Kampüste Yaşam):** 110+ kulüp, spor tesisleri, kültür merkezleri ve Kanuni Kampüsü sosyal olanakları.
- **Zorunlu Footer:** KTÜ resmî adresi, santral ve faks numaraları, resmî e-posta/KEP, sosyal medya butonları ve hızlı bağlantılar.

### 2. Alt Sayfa 1: Kurumsal Tanıtım (`tarihce.html`)
- **Tür:** Kurumsal Tanıtım / Tarihçe
- **Özellikler:** Türkiye'nin Anadolu'daki ilk üniversitesinin 1955'ten bugüne uzanan başarı hikayesi, Rektör mesajı, 1955-2026 arası etkileşimli kronolojik zaman çizelgesi (timeline), misyon, vizyon ve kurumsal değerler.

### 3. Alt Sayfa 2: Liste Türü (`haberler.html`)
- **Tür:** Liste / Haberler, Duyurular ve Etkinlikler
- **Özellikler:** JavaScript destekli canlı kategori filtreleme tabları (Araştırma, Akademik, Duyurular, Etkinlikler), anlık başlık arama kutusu, 2 kolonlu semantik mizanpaj, hızlı duyurular akışı, etkinlik takvimi, e-bülten kayıt alanı ve sayfalama (pagination).

### 4. Alt Sayfa 3: Form Türü (`iletisim.html`)
- **Tür:** Form / İletişim, Ulaşım ve SSS
- **Özellikler:** Eksiksiz HTML5 form elemanları (ad-soyad, e-posta, telefon, muhatap birim seçimi, konu, mesaj, KVKK onay kutusu, geri bildirim bildirimi), kampüs ulaşım rehberi (havalimanı, otogar, meydan dolmuşları), birim dahili telefon rehberi tablosu (`<table>`) ve etkileşimli Sıkça Sorulan Sorular (SSS akordiyonu).

---

## 🛠️ Teknik Standartlar ve Uyumluluk

- **Semantik HTML5:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<table>` etiketleri amacına uygun kullanılmıştır.
- **Harici CSS (Inline CSS Yoktur):** Tasarım kuralları gereğince HTML dosyaları içerisinde hiçbir `style="..."` niteliği kullanılmamış, tüm biçimlendirme `css/style.css` içerisinde toplanmıştır.
- **Düzen (Layout):** Modern **CSS Grid** ve **Flexbox** mimarisi kullanılmıştır.
- **Responsive (Mobil Uyum):** Masaüstü, tablet ve mobil cihazlar için CSS Medya Sorguları (`@media`) yazılmış, dokunmatik cihazlara uygun hamburger menü entegre edilmiştir.
- **Kırık Link Kontrolü:** Tüm sayfalar arasındaki bağlantılar, menü linkleri ve alt sayfa yönlendirmeleri test edilmiş; hiçbir kırık link bulunmamaktadır.

---

## 📦 Kütüphaneler ve Dış Kaynaklar

- **İkonlar:** [Font Awesome 6 (CDN)](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css)
- **Tipografi:** [Google Fonts](https://fonts.google.com/) — *Inter* (Gövde metinleri) ve *Montserrat* (Başlıklar)
- **CSS / JS:** Sıfırdan özel yazılmıştır (Hazır template kopyalanmamıştır).

---

## 🤖 Kullanılan Yapay Zekâ Araçları Beyanı

> **Etik Kural Beyanı (Yönerge Madde 7 Gereğince):**  
> Bu projenin kod mimarisinin planlanması, semantik HTML5 iskeletinin oluşturulması, modern harici CSS düzeni (Grid & Flexbox) ve responsive yapılandırmasında **Google Gemini / Antigravity AI** asistanından yararlanılmıştır. Üretilen tüm kodlar grup üyeleri tarafından incelenmiş, KTÜ içeriklerine göre özelleştirilmiş ve sunumda açıklanabilir duruma getirilmiştir.




