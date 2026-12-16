# Feyz.li

> Kafa açan içerikler için Airtable destekli statik web platformu.

Feyz.li, Airtable üzerinde tutulan kişisel veya kürasyon içeriklerini Next.js App Router mimarisiyle derleyip yüksek performanslı, SEO dostu statik sayfalar olarak sunar.

---

## İçindekiler

- [1. Eğitim: Hızlı Başlangıç (Tutorial)](#1-eğitim-hızlı-başlangıç-tutorial)
  - [1.1 Ön Koşullar](#11-ön-koşullar)
  - [1.2 Depoyu Klonlama ve Kurulum](#12-depoyu-klonlama-ve-kurulum)
  - [1.3 Airtable Tabanını Hazırlama](#13-airtable-tabanını-hazırlama)
  - [1.4 Ortam Değişkenlerini Tanımlama](#14-ortam-değişkenlerini-tanımlama)
  - [1.5 Geliştirme Sunucusunu Başlatma](#15-geliştirme-sunucusunu-başlatma)
- [2. Nasıl Yapılır? Kılavuzları (How-To Guides)](#2-nasıl-yapılır-kılavuzları-how-to-guides)
  - [2.1 Airtable Şablonunu İçe Aktarma](#21-airtable-şablonunu-içe-aktarma)
  - [2.2 Alıntı (Quote) Formatında İçerik Ekleme](#22-alıntı-quote-formatında-içerik-ekleme)
  - [2.3 Kapak Görseli Ekleme](#23-kapak-görseli-ekleme)
  - [2.4 Taslak İçerik Yönetimi](#24-taslak-içerik-yönetimi)
  - [2.5 Yeni Etiket Sayfaları ve Filtreleme](#25-yeni-etiket-sayfaları-ve-filtreleme)
  - [2.6 Vercel Üzerinde Dağıtım (Deployment)](#26-vercel-üzerinde-dağıtım-deployment)
  - [2.7 GitHub Pages Üzerinde Dağıtım (Opsiyonel)](#27-github-pages-üzerinde-dağıtım-opsiyonel)
  - [2.8 CLI Araçları ile Yönetim (Vercel & Airtable CLI)](#28-cli-araçları-ile-yönetim-vercel--airtable-cli)
  - [2.9 Tarayıcı Yer İmlerini (Bookmarks) İçe Aktarma](#29-tarayıcı-yer-imlerini-bookmarks-içe-aktarma)
  - [2.10 Birim Testleri Çalıştırma (Unit Testing)](#210-birim-testleri-çalıştırma-unit-testing)
- [3. Referans (Reference)](#3-referans-reference)
  - [3.1 Airtable Tablo Şeması](#31-airtable-tablo-şeması)
  - [3.2 Ortam Değişkenleri Referansı](#32-ortam-değişkenleri-referansı)
  - [3.3 Komut Referansı](#33-komut-referansı)
  - [3.4 TypeScript Arayüzleri](#34-typescript-arayüzleri)
  - [3.5 Rota ve Dizin Yapısı](#35-rota-ve-dizin-yapısı)
- [4. Mimari ve Açıklama (Explanation)](#4-mimari-ve-açıklama-explanation)
  - [4.1 Mimari Yaklaşım: Neden Airtable + Next.js?](#41-mimari-yaklaşım-neden-airtable--nextjs)
  - [4.2 Veri Akışı ve Önbellekleme Stratejisi](#42-veri-akışı-ve-önbellekleme-stratejisi)
  - [4.3 Statik Sayfa Üretimi (SSG) ve Sayfalama Algoritması](#43-statik-sayfa-üretimi-ssg-ve-sayfalama-algoritması)
  - [4.4 Güvenlik ve API Kotası Yönetimi](#44-güvenlik-ve-api-kotası-yönetimi)
- [5. Teşekkür ve Lisans (Credits & License)](#5-teşekkür-ve-lisans-credits--license)

---

## 1. Eğitim: Hızlı Başlangıç (Tutorial)

Bu eğitim, projeyi ilk defa çalıştıracak geliştiriciler için hazırlanmıştır. Adımları tamamladığınızda yerel ortamınızda Airtable verilerini çeken çalışan bir Next.js uygulamasına sahip olacaksınız.

### 1.1 Ön Koşullar

Başlamadan önce çalışma ortamınızda aşağıdakilerin kurulu olduğundan emin olun:

- **Node.js**: v22.18.x veya üzeri (yer imi içe aktarma betiği TypeScript'i doğrudan çalıştırdığı için)
- **npm**: v10.x veya üzeri
- **Git**
- **Airtable Hesabı** ve bir [Personal Access Token](https://airtable.com/create/tokens) (siteyi çalıştırmak için `data.records:read` izni yeterlidir; yer imi içe aktarma betiğini kullanacaksanız `data.records:write` iznini de ekleyin)

### 1.2 Depoyu Klonlama ve Kurulum

Depoyu yerel makinenize klonlayın ve bağımlılıkları yükleyin:

```bash
git clone https://github.com/ozgurulukir/feyz-personal.git
cd feyz-personal
npm ci
```

> **Not:** Bu projede paket yöneticisi olarak `npm` kullanılır (`package-lock.json` kilit dosyasıdır). `npm ci`, CI ortamıyla aynı şekilde kilit dosyasındaki kesin sürümleri deterministik olarak kurar.

### 1.3 Airtable Tabanını Hazırlama

1. Airtable paneline giriş yapın ve **Create a base** seçeneğiyle yeni bir çalışma alanı oluşturun.
2. Tabloyu oluşturmak için projenin kök dizinindeki [`airtable-template.csv`](./airtable-template.csv) dosyasını kullanın (**Add or import** > **CSV file**).
3. Tablo adını `content` olarak belirleyin.
4. Alan türlerini içe aktarım sihirbazında veya içe aktarım sonrasında [3.1 Airtable Tablo Şeması](#31-airtable-tablo-şeması) tablosuna uygun şekilde ayarlayın.

### 1.4 Ortam Değişkenlerini Tanımlama

Örnek çevre değişkenleri dosyasını `.env` olarak çoğaltın:

```bash
cp .env.example .env
```

`.env` dosyasını açıp Airtable erişim bilgilerinizi girin:

```env
AIRTABLE_API_KEY=pat_ornek_tokeniniz_buraya
AIRTABLE_BASE_ID=app_kendi_base_id_niz
AIRTABLE_TABLE_NAME=content
```

> Kendi base ID'nizi Airtable tablonuzun adres çubuğundaki URL'den (`https://airtable.com/appXXXXXXXXXXXXXX/...`) edinebilirsiniz.

### 1.5 Geliştirme Sunucusunu Başlatma

Yerel geliştirme sunucusunu çalıştırın:

```bash
npm run dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın. Airtable tablonuzdaki `draft` değeri işaretli olmayan kayıtların başarıyla listelendiğini göreceksiniz.

---

## 2. Nasıl Yapılır? Kılavuzları (How-To Guides)

Belirli problemleri ve senaryoları çözmek için aşağıdaki kılavuzları uygulayabilirsiniz.

### 2.1 Airtable Şablonunu İçe Aktarma

Var olan bir Airtable base'ine Feyz şablonunu eklemek için:

1. Kök dizindeki [`airtable-template.csv`](./airtable-template.csv) dosyasını açın veya doğrudan Airtable'a yükleyin.
2. Sütunların veri türlerini şu şekilde yapılandırın:
   - `title`: Single line text
   - `url`: URL
   - `summary`: Long text
   - `source`: URL
   - `tags`: Multiple select
   - `createdDate`: Date (Time dahil: ISO 8601)
   - `image`: Attachment
   - `draft`: Checkbox
   - `author`: Single line text
3. Tablonuzun görünüm (view) adının `Grid view` olduğunu kontrol edin (`utils/airtable.ts` bu görünümü sorgular).

### 2.2 Alıntı (Quote) Formatında İçerik Ekleme

Büyük puntolu, özet metni içermeyen vurgulu bir söz/alıntı kartı oluşturmak için:

1. Yeni bir satır açın ve `title` alanına alıntıyı yazın.
2. `url` alanına söz konusu kaynağın bağlantısını verin.
3. `tags` alanına mutlaka `quote` etiketini ekleyin.
4. `summary` alanını boş bırakabilirsiniz.

Bileşen (`components/feyz.tsx`) `tags` dizisinde `quote` etiketini algıladığında kartı büyük tipografi ile biçimlendirir.

### 2.3 Kapak Görseli Ekleme

Bir içeriğe sağ tarafta görünecek küçük kapak görseli bağlamak için:

1. Airtable arayüzünde ilgili satırın `image` hücresine tıklayın.
2. Görsel dosyanızı sürükleyip bırakın (veya URL ile yükleyin).
3. CSV ile toplu aktarım yapıyorsanız, `image` sütununa doğrudan genel erişimli bir resim linki (örn. Unsplash URL'i) verin; Airtable dosyayı otomatik indirecektir.

Next.js `Image` bileşeni görseli otomatik optimize eder ve `next.config.js` içinde yapılandırılmış `*.airtableusercontent.com` ile `dl.airtable.com` adreslerinden çeker.

### 2.4 Taslak İçerik Yönetimi

Bir içeriği hazırlayıp hemen yayına almamak için:

1. İlgili kaydın `draft` kutucuğunu işaretleyin (`true`).
2. API sorgusu `filterByFormula: draft=FALSE()` kuralını kullandığından bu kayıt Next.js tarafından derlenmez ve sitede görünmez.
3. İçeriği yayınlamak istediğinizde `draft` kutucuğundaki işareti kaldırmanız yeterlidir.

### 2.5 Yeni Etiket Sayfaları ve Filtreleme

Yeni bir kategoriyi filtre olarak sunmak için:

1. İçeriğin `tags` hücresine dilediğiniz etiketi yazın (örn: `Tasarım`, `Yapay Zeka`).
2. Derleme sırasında `generateStaticParams` tüm etiketleri toplar, tekilleştirir ve her biri için `/tag/[tag]` rotası üretir.
3. Sayfa üstündeki etiket navigasyon menüsü (`components/nav.tsx`) bu etiketleri otomatik olarak listeleyecektir.

### 2.6 Vercel Üzerinde Dağıtım (Deployment)

Feyz.li, Vercel platformuna özgü Incremental Static Regeneration (ISR) ve görsel optimizasyonu avantajlarını kullanır. Dağıtımı iki farklı yöntemle gerçekleştirebilirsiniz:

#### Yöntem A: GitHub Entegrasyonu ile Otomatik Dağıtım (Önerilen)

1. Kodlarınızı GitHub deponuza gönderin:

   ```bash
   git push origin main
   ```

2. [Vercel Dashboard](https://vercel.com/new)'a gidin ve **Import Git Repository** ile deponuzu seçin.
3. **Configure Project** ekranında **Environment Variables** bölümünü genişletin ve aşağıdaki anahtarları ekleyin:
   - `AIRTABLE_API_KEY`: Airtable Personal Access Token (Zorunlu)
   - `AIRTABLE_BASE_ID`: Airtable Base ID (Opsiyonel, varsayılan: `appeqvrnUnbvHVDmH`)
   - `AIRTABLE_TABLE_NAME`: Tablo adı (Opsiyonel, varsayılan: `content`)
4. **Deploy** butonuna tıklayın.

> [!IMPORTANT]
> Next.js derleme esnasında (`generateStaticParams` ve `getRecords`) Airtable'dan tüm içerikleri çeker. `AIRTABLE_API_KEY` tanımlı değilse derleme uyarı verir ve **boş içerikle** tamamlanır; bu nedenle canlıya almadan önce anahtarı eklediğinizden emin olun.

#### Yöntem B: Vercel CLI ile Komut Satırından Dağıtım

Terminalden doğrudan dağıtım yapmak için:

```bash
# Projeyi Vercel hesabınıza bağlayın
npx vercel

# Çevre değişkenlerini Vercel projenize ekleyin
npx vercel env add AIRTABLE_API_KEY
npx vercel env add AIRTABLE_BASE_ID
npx vercel env add AIRTABLE_TABLE_NAME

# Üretim (Production) derlemesini başlatın
npx vercel --prod
```

#### İsteğe Bağlı: Airtable Değişikliklerinde Anında Dağıtım (Deploy Hook)

Airtable'da yeni bir içerik eklendiğinde 6 saatlik ISR döngüsünü beklemeden derlemeyi anında tetiklemek için:

1. Vercel projenizde **Settings** > **Git** > **Deploy Hooks** bölümüne gidin.
2. `airtable-publish` adıyla yeni bir hook oluşturup verilen URL'i kopyalayın.
3. Airtable tablonuzda **Automations** sekmesine gidin; bir içerik yayına alındığında (`draft = false`) bu webhook adresine `POST` isteği atan bir otomasyon kuralı tanımlayın.

### 2.7 GitHub Pages Üzerinde Dağıtım (Opsiyonel)

Feyz.li'yi Vercel kullanmadan, tamamen ücretsiz GitHub Pages üzerinde de yayınlayabilirsiniz. Bu mod isteğe bağlıdır ve varsayılan Vercel davranışını değiştirmez: `DEPLOY_TARGET=github-pages` verilmediği sürece `next.config.js` normal (ISR + görsel optimizasyonu) modda kalır.

#### Vercel ile Arasındaki Farklar

| Konu | Vercel | GitHub Pages |
|---|---|---|
| Barındırma | Sunucusuz/edge altyapı | Yalnızca statik dosyalar (`out/`) |
| İçerik yenileme | ISR (6 saat) | Build anında donar; yeniden build gerekir |
| Görsel optimizasyonu | `next/image` optimizer | `images.unoptimized` (kaynak görsel servis edilir) |
| Analitik | `@vercel/analytics` | Otomatik devre dışı |
| Site görünürlüğü | Proje ayarına bağlı | Public repo'larda herkese açık |

#### 1. GitHub Pages Kaynağını Ayarlama

Depo **Settings** > **Pages** > **Build and deployment** bölümünde **Source** olarak **GitHub Actions** seçin. Ardından **Settings** > **Secrets and variables** > **Actions** > **Variables** altında `ENABLE_GITHUB_PAGES` değişkenini `true` yapın. Workflow bu değişken tanımlı değilken atlanır; böylece varsayılan Vercel dağıtımı ve CI durumu etkilenmez. Etkinleştirildiğinde `.github/workflows/deploy-pages.yml`, `main` dalına yapılan push'larda, manuel tetiklemede ve 6 saatlik zamanlamayla çalışır.

#### 2. Gerekli Secret ve Değişkenler

**Settings** > **Secrets and variables** > **Actions** bölümünde:

- **Secret:** `AIRTABLE_API_KEY` (zorunlu)
- **Repository variable (zorunlu):** `ENABLE_GITHUB_PAGES=true` (workflow'u etkinleştirir)
- **Repository variable (opsiyonel):** `AIRTABLE_BASE_ID`, `AIRTABLE_TABLE_NAME`

`AIRTABLE_API_KEY` yalnızca build sırasında sunucu tarafında okunur. `NEXT_PUBLIC_` ön eki taşımadığı için `out/` içindeki HTML/JS çıktısına gömülmez. Statik export modunda anahtar eksikse veya Airtable isteği başarısız olursa build hata verir; böylece yanlışlıkla boş bir site yayınlanmaz.

#### 3. Alt Yol (basePath) Davranışı

Workflow, `actions/configure-pages` çıktısını kullanır:

- Proje sayfası (`https://<kullanıcı>.github.io/feyz-personal/`) için `basePath=/feyz-personal` otomatik uygulanır.
- Kullanıcı/organizasyon sayfası (`https://<kullanıcı>.github.io/`) veya özel alan adı için `basePath` boş kalır.

`NEXT_PUBLIC_SITE_URL` de workflow içinde `base_url` çıktısından beslenir; böylece `sitemap.xml`, `robots.txt` ve Open Graph bağlantıları doğru üretilir.

#### 4. Yerel Önizleme

Statik çıktıyı yerelde üretip denetlemek için:

```bash
# Proje sayfası (alt yol ile)
DEPLOY_TARGET=github-pages PAGES_BASE_PATH=/feyz-personal \
  NEXT_PUBLIC_SITE_URL=http://localhost:3000/feyz-personal npm run build

# Export dosyaları kökte üretilir ama HTML /feyz-personal/... yollarına
# başvurur; bu yüzden çıktıyı eşleşen alt dizin altında servis edin.
mkdir -p /tmp/feyz-preview/feyz-personal
cp -r out/. /tmp/feyz-preview/feyz-personal/
npx serve /tmp/feyz-preview
# http://localhost:3000/feyz-personal/ adresini açın

# Kullanıcı sayfası veya özel alan adı (kök yol)
DEPLOY_TARGET=github-pages npm run build
npx serve out
# http://localhost:3000/ adresini açın
```

`npx serve out` komutu alt yol verilmiş bir build için çalışmaz; çünkü HTML `/feyz-personal/_next/...` gibi yollara başvurur. `serve` paketi `package.json` bağımlılıklarında yer almaz; `npx serve` komutu paketi geçici olarak indirip çalıştırır. `out/` dizini `.gitignore` içinde olduğu için yanlışlıkla commit edilmez.

#### 5. Zamanlanmış Yenileme ve Sınırlar

- GitHub Pages'te ISR yoktur. Airtable'daki değişiklikler ancak yeniden build ile yayına girer. Workflow'daki `schedule` satırı 6 saatte bir build tetikler; istemiyorsanız bu satırı kaldırabilirsiniz.
- `ENABLE_GITHUB_PAGES` değişkeni tanımlı değilse push ve zamanlanmış çalışmalar atlanır; Vercel dağıtımı tek başına devam eder.
- Proje sayfası alt yolunda (`/feyz-personal/`) `robots.txt` alan adı kökünde aranır; `/feyz-personal/robots.txt` okunmaz. `sitemap.xml` dosyasını arama konsolundan manuel olarak gönderin.
- GitHub, 60 gün boyunca hareket olmayan depolarda zamanlanmış workflow'ları devre dışı bırakabilir.
- GitHub Actions artifact deploy kullandığınızda `.nojekyll` gerekmez. `gh-pages` dalına manuel push ediyorsanız `_next/` klasörünün servis edilmesi için `out/.nojekyll` ekleyin.
- Airtable imzalı görsel URL'leri süreli olabilir; uzun ömürlü görseller için build sırasında indirme veya özel bir image loader gerekebilir.

> [!NOTE]
> Statik export modunda `AIRTABLE_API_KEY` tanımlı değilse veya Airtable isteği başarısız olursa build bilinçli olarak hata verir; böylece eksik yapılandırmayla boş bir site yayınlanmaz. Vercel modunda bu durumda boş liste döner ve site çalışmaya devam eder.

### 2.8 CLI Araçları ile Yönetim (Vercel & Airtable CLI)

Terminal üzerinden hem dağıtım süreçlerini hem de Airtable içeriklerini yönetebilirsiniz.

#### Vercel CLI Pratik Kullanımı

Yerel geliştirme ile Vercel ortamını senkronize etmek için:

```bash
# Vercel hesabınıza giriş yapın
npx vercel login

# Mevcut depoyu Vercel projenizle ilişkilendirin
npx vercel link

# Vercel dashboard'undaki ortam değişkenlerini yerel .env.local dosyasına çekin
npx vercel env pull .env.local

# Yerel ortamda üretim benzeri önizleme derlemesi çalıştırın
npx vercel build

# Önizleme (Preview) ortamına dağıtın
npx vercel

# Canlı (Production) ortama dağıtın
npx vercel --prod
```

#### Airtable CLI ve cURL ile İçerik Yönetimi

Airtable web arayüzünü açmadan doğrudan terminalden içerik eklemek veya mevcut kayıtları listelemek için:

##### 1. cURL (Doğrudan REST API)

```bash
# Kayıtları listeleme (Draft olmayanlar)
curl -s -H "Authorization: Bearer $AIRTABLE_API_KEY" \
  "https://api.airtable.com/v0/$AIRTABLE_BASE_ID/$AIRTABLE_TABLE_NAME?filterByFormula=draft=FALSE()"

# Terminalden yeni bir içerik ekleme
curl -X POST "https://api.airtable.com/v0/$AIRTABLE_BASE_ID/$AIRTABLE_TABLE_NAME" \
  -H "Authorization: Bearer $AIRTABLE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "fields": {
      "title": "Terminalden Eklenen Yazı",
      "url": "https://example.com/terminal-post",
      "summary": "cURL kullanılarak doğrudan Airtable API üzerinden eklenmiştir.",
      "source": "https://example.com",
      "tags": ["Frontend", "CLI"],
      "createdDate": "'$(date -u +"%Y-%m-%dT%H:%M:%SZ")'",
      "draft": false
    }
  }'
```

##### 2. airtable-cli Paketi

> [!NOTE]
> `airtable-cli`, bu depoda yer almayan harici bir üçüncü parti pakettir; komut sözdizimi ve bayraklar paket sürümüne göre değişiklik gösterebilir.

```bash
# airtable-cli ile hızlı kayıt ekleme
npx airtable-cli add \
  --api-key "$AIRTABLE_API_KEY" \
  --base "$AIRTABLE_BASE_ID" \
  --table "$AIRTABLE_TABLE_NAME" \
  title "Yeni Başlık" \
  url "https://example.com" \
  createdDate "$(date -u +"%Y-%m-%dT%H:%M:%SZ")"
```

### 2.9 Tarayıcı Yer İmlerini (Bookmarks) İçe Aktarma

Chrome, Safari, Firefox, Arc veya Edge gibi tarayıcılardan dışa aktardığınız HTML yer imi dosyasını tek komutla doğrudan Airtable tablonuza aktarabilirsiniz.

#### Yetkilendirme Notu

Yer imi aktarımı Airtable'a yeni kayıt eklediği ve güncellediği için, `AIRTABLE_API_KEY` belirtecinizin hem `data.records:read` hem de `data.records:write` yetkilerine sahip olması gerekir.

#### Öne Çıkan Özellikler

- **Klasör Filtresi (`--folder`):** Yalnızca belirlediğiniz klasördeki linkleri aktarır (örn: sadece `Feyz` veya `Okuma`).
- **Akıllı Birleştirme (Selective Upsert):** Aynı URL veritabanında zaten varsa önceki verilerinizi ezmez; **sadece boş olan alanları** (özet, kaynak, etiket vb.) tamamlar.
- **Tarih Filtresi (`--since`):** Belirli bir tarihten (`2024-01-01`) veya son X günden (`30d`) sonra eklenenleri seçer.
- **Alan Adı Filtresi (`--exclude`):** Sosyal medya, video veya arama portallarını hariç tutar.
- **Kayıt Sınırı (`--limit`):** İşlenecek maksimum yer imi sayısını sınırlar; tüm tabloya yazmadan önce küçük bir örneklemle test etmek için idealdir.
- **Batch API Desteği:** Airtable API'sine 10'arlı paketler halinde göndererek kota (rate limit) aşımını engeller.
- **Simülasyon (`--dry-run`):** Veritabanına yazmadan nelerin ekleneceğini ve güncelleneceğini terminalde önizler. `AIRTABLE_API_KEY` tanımlı olmasa bile çalışır (bu durumda Airtable karşılaştırması olmadan yerel dosya analizi yapar).
- **Yardım (`--help` / `-h`):** Desteklenen tüm CLI bayraklarını ve kullanım örneklerini yazdırır.

#### Kullanım Örnekleri

```bash
# 1. bookmarks.html dosyasını simüle edin (Airtable'a hiçbir şey yazmaz; API anahtarı olmadan da çalışır)
npm run import:bookmarks -- --dry-run

# 2. İlk 5 yer imini simüle ederek hızlıca test edin
npm run import:bookmarks -- --limit=5 --dry-run

# 3. Sadece "Feyz" klasöründeki yer imlerini aktarın
npm run import:bookmarks -- --folder="Feyz"

# 4. Özel bir dosyadan, ek etiketle ve youtube linklerini hariç tutarak aktarın
npm run import:bookmarks -- --file=yerimlerim.html --folder="Okuma" --tag="Teknoloji" --exclude=youtube.com

# 5. Son 30 günde eklenenleri taslak (draft=true) olarak aktarın
npm run import:bookmarks -- --since=30d --draft=true

# 6. Tüm seçenekleri görüntüleyin
npm run import:bookmarks -- --help
```

### 2.10 Birim Testleri Çalıştırma (Unit Testing)

Projedeki çekirdek modüller Vitest ile 6 test dosyasında doğrulanır:

- `utils/airtable.test.ts` — `getRecords` veri çekme, sayfalama, hata ve zaman aşımı davranışları
- `utils/find-feyz-by-slug.test.ts` — slug üretimi ve kayıt eşleştirme
- `utils/helper.test.ts` — `pageFill` sayfalama yardımcısı
- `utils/site.test.ts` — site meta veri yapılandırması ve fallback'leri
- `utils/static-params.test.ts` — `withExportFallback` statik export sentinel parametresi
- `scripts/parse-bookmarks.test.ts` — HTML yer imi ayrıştırıcı ve URL normalleştirme

```bash
# Tüm birim testleri tek seferde çalıştırın
npm test

# İzleme modunda (watch mode) testleri başlatın
npx vitest
```

---

## 3. Referans (Reference)

Projenin teknik veri modelleri, ortam değişkenleri ve komut tanımları.

### 3.1 Airtable Tablo Şeması

| Sütun Adı | Airtable Tipi | TS Tipi | Zorunlu? | Varsayılan / Örnek | Açıklama |
|---|---|---|---|---|---|
| `title` | Single line text | `string` | Evet | `"Tasarım Sistemleri Mimarisi"` | Kart başlığı ve slug kaynağı (Primary field) |
| `url` | URL | `string` | Evet | `"https://example.com/yazi"` | Tıklanınca açılacak asıl hedef bağlantı |
| `summary` | Long text | `string?` | Hayır | `"Ölçeklenebilir arayüzler..."` | Başlık altında gösterilen kısa açıklama |
| `source` | URL | `string?` | Hayır | `"https://example.com"` | Kaynak alan adı kartın altında ayrıştırılır (`hostname`) |
| `tags` | Multiple select | `string[]` | Evet | `["Frontend", "quote"]` | Etiketler. `quote` etiketi özel alıntı biçimini tetikler |
| `createdDate` | Date & Time | `string` | Evet | `"2026-01-15T10:00:00.000Z"` | ISO 8601 tarihi; azalan sıralama ve göreli zaman için |
| `image` | Attachment | `AirtableAttachment[]?` | Hayır | `[ { url: "..." } ]` | Kartın sağ tarafındaki kapak görseli |
| `draft` | Checkbox | `boolean?` | Hayır | `false` | `true` ise kayıt `draft=FALSE()` filtresine takılır |
| `author` | Single line text | `string?` | Hayır | `"ademilter"` | İçerik küratörü veya yazar adı |

### 3.2 Ortam Değişkenleri Referansı

| Değişken | Zorunlu? | Varsayılan | Açıklama |
|---|---|---|---|
| `AIRTABLE_API_KEY` | Evet | - | Airtable REST API erişim belirteci (Personal Access Token) |
| `AIRTABLE_BASE_ID` | Hayır | `appeqvrnUnbvHVDmH` | Hedef Airtable base kimliği |
| `AIRTABLE_TABLE_NAME` | Hayır | `content` | Sorgulanacak Airtable tablosu |
| `NEXT_PUBLIC_SITE_TITLE` | Hayır | `Feyz` | Sitenin ana başlığı ve marka adı |
| `NEXT_PUBLIC_SITE_DESCRIPTION` | Hayır | `Kafa açıcı içerikler` | Varsayılan meta ve OpenGraph açıklaması |
| `NEXT_PUBLIC_SITE_URL` | Hayır | `https://feyz.vercel.app` | Kalıcı bağlantılar, robots.txt ve sitemap için kök URL |
| `NEXT_PUBLIC_SITE_TWITTER_HANDLE` | Hayır | `@ademilter` | Twitter kartları için kullanıcı adı |
| `NEXT_PUBLIC_SITE_LANGUAGE` | Hayır | `tr` | HTML `lang` niteliği |
| `VERCEL_PROJECT_PRODUCTION_URL` | Hayır | - | Vercel tarafından sağlanan otomatik üretim URL'i (`NEXT_PUBLIC_SITE_URL` yoksa fallback) |
| `DEPLOY_TARGET` | Hayır | - | `github-pages` ise statik export modu (`output: 'export'`) etkinleşir |
| `PAGES_BASE_PATH` | Hayır | - | GitHub Pages alt yolu; `actions/configure-pages` tarafından sağlanır |

### 3.3 Komut Referansı

| Komut | Açıklama |
|---|---|
| `npm run dev` | Geliştirme sunucusunu yerel ortamda (`localhost:3000`) başlatır. |
| `npm run build` | Next.js üretim derlemesini çalıştırır ve statik sayfaları üretir. |
| `DEPLOY_TARGET=github-pages npm run build` | GitHub Pages için `out/` dizinine tam statik çıktı üretir (proje sayfası için `PAGES_BASE_PATH` de verin). |
| `npm run start` | Derlenmiş üretim paketini yerel sunucuda çalıştırır. |
| `npm run lint` | ESLint kurallarını tüm proje dosyaları üzerinde denetler (`eslint .`). |
| `npm test` | Vitest ile birim testleri (unit test) çalıştırır (`vitest run`). |
| `npm run format` | `app/`, `components/`, `utils/`, `types/` ve `scripts/` altındaki `.ts`, `.tsx` ve `.css` dosyalarını Prettier ile biçimlendirir (kök yapılandırma, JSON, Markdown ve YAML dosyaları kapsam dışıdır). |
| `npm run format:check` | Aynı kaynak dizinlerindeki `.ts`, `.tsx` ve `.css` dosyalarının Prettier kurallarına uygunluğunu doğrular (dosya yazmaz). |
| `npm run import:bookmarks` | Tarayıcı HTML yer imi dosyasını Airtable'a filtreleyip aktarır. |

> [!TIP]
> Değişiklikleri göndermeden önce tüm kontrolleri tek satırda çalıştırabilirsiniz:
>
> ```bash
> npm run lint && npm run format:check && npm test && npm run build
> ```

### 3.4 TypeScript Arayüzleri

Projenin Airtable veri tipleri [`types/airtable.ts`](./types/airtable.ts) içinde tanımlanmıştır:

```ts
export interface AirtableAttachment {
  id: string
  width: number
  height: number
  url: string
  filename?: string
  size?: number
  type?: string
  thumbnails?: {
    small?: { url: string; width: number; height: number }
    large?: { url: string; width: number; height: number }
    full?: { url: string; width: number; height: number }
  }
}

export interface AirtableRecord {
  id: string
  createdTime: string
  fields: {
    title?: string
    url?: string
    createdDate?: string
    tags?: string[]
    summary?: string
    source?: string
    draft?: boolean
    author?: string
    image?: AirtableAttachment[]
  }
}
```

> **Not:** Airtable REST API boş bırakılan alanları JSON çıktısında döndürmediği için `fields` altındaki tüm özellikler TypeScript tarafında opsiyonel (`?:`) olarak tanımlanmıştır.

### 3.5 Rota ve Dizin Yapısı

#### Rota Tablosu

| Rota | Dosya | İşlev |
|---|---|---|
| `/` | `app/page.tsx` | Ana sayfa ilk sayfa içerikleri (`DATA_PER_PAGE = 10`) |
| `/[page]` | `app/[page]/page.tsx` | Ana sayfa sayfalanmış içerik listesi |
| `/tag/[tag]` | `app/tag/[tag]/page.tsx` | Belirli bir etikete ait ilk sayfa |
| `/tag/[tag]/[page]` | `app/tag/[tag]/[page]/page.tsx` | Belirli bir etikete ait sayfalanmış liste |
| `/feyz/[slug]` | `app/feyz/[slug]/page.tsx` | Tekil içerik detay / kalıcı bağlantı (permalink) sayfası |
| `/sitemap.xml` | `app/sitemap.ts` | Arama motorları için dinamik site haritası |
| `/robots.txt` | `app/robots.ts` | Arama motoru tarama kuralları |
| 404 | `app/not-found.tsx` | Özel "Sayfa Bulunamadı" hata görünümü |

#### Dizin Yapısı

- `app/`: Next.js App Router sayfaları, düzenleri (`layout.tsx`), global stiller, fontlar ve meta veri rotaları.
- `components/`: Tekrar kullanılabilir React bileşenleri (`feyz.tsx`, `container.tsx`, `header.tsx` vb.).
- `scripts/`: Tarayıcı yer imlerini içe aktarma (`import-bookmarks.ts`) ve ayrıştırma betikleri (`parse-bookmarks.ts`).
- `types/`: Airtable veri modelleri ve TypeScript tip tanımları (`airtable.ts`).
- `utils/`: Veri çekme (`airtable.ts`), site meta veri SSOT (`site.ts`), yardımcı fonksiyonlar ve birim testler.
- `public/`: Web uygulaması bildirimi (`manifest.json`) ve statik varlıklar.
- `.github/workflows/`: CI/CD iş akışları; `deploy-pages.yml` GitHub Pages dağıtımını yönetir.

---

## 4. Mimari ve Açıklama (Explanation)

Tasarımsal kararlar, çalışma ilkeleri ve mimari mantık.

### 4.1 Mimari Yaklaşım: Neden Airtable + Next.js?

Geleneksel içerik yönetim sistemleri (CMS) ayrı bir veritabanı, yönetim paneli, kimlik doğrulama katmanı ve sunucu bakımı gerektirir. Feyz.li mimarisi bu maliyeti sıfıra indirmek üzere tasarlanmıştır:

- **Kullanıcı Arayüzü Olarak Airtable:** İçerik girişi, etiketleme, görsel yükleme ve taslak yönetimi doğrudan Airtable'ın hazır tablo arayüzünde yapılır. Veri girişi için ayrı bir CMS kodlamaya gerek kalmaz.
- **Yüksek Hız ve Güvenlik Olarak Next.js SSG:** İçerikler derleme sırasında statik HTML dosyalarına dönüştürülür. Ziyaretçi doğrudan CDN üzerinden statik dosya alır; veritabanı sorgusu gecikmesi veya sunucu yükü oluşmaz.

### 4.2 Veri Akışı ve Önbellekleme Stratejisi

Veri çekme mekanizması [`utils/airtable.ts`](./utils/airtable.ts) içerisindedir:

```mermaid
flowchart LR
    A["Airtable REST API"] -->|"fetch (revalidate: 21600)"| B["getRecords()"]
    B -->|"Derleme Zamanı (SSG)"| C["Next.js App Router"]
    C -->|"export const revalidate = 21600"| D["Statik Sayfalar (ISR - 6 Saat)"]
```

1. **`next: { revalidate: 21600 }`:** Airtable isteği Next.js Data Cache'e alınır ve 6 saatte bir arka planda yenilenir. Böylece derleme sırasında yinelenen API çağrıları engellenir ve süreç ömrü boyunca sabit kalan bir bellek önbelleği oluşmaz.
2. **`export const revalidate = 21600`:** Sayfa düzeyinde 6 saatlik (21.600 saniye) ISR (Incremental Static Regeneration) tanımlıdır. Airtable'a yeni içerik eklendiğinde sitenin tamamını yeniden derlemeye gerek kalmadan sayfalar arka planda periyodik olarak yenilenir.
3. **Hata Durumunda Önbellekleme Yok:** Airtable'dan alınan hatalı yanıtlar veya ağ hataları boş diziye dönüşür ve önbelleğe yazılmaz; geçici bir hata kalıcı olarak önbelleklenmez.

> [!NOTE]
> Bu önbellekleme davranışı Vercel dağıtımı için geçerlidir. `DEPLOY_TARGET=github-pages` ile yapılan statik export'ta ISR yoktur; `revalidate` değerleri yok sayılır ve içerik yalnızca yeniden build ile güncellenir (bkz. [2.7](#27-github-pages-üzerinde-dağıtım-opsiyonel)).

### 4.3 Statik Sayfa Üretimi (SSG) ve Sayfalama Algoritması

Sitede dinamik sunucu render'ı (SSR) yerine tamamen statik dışa aktarım (SSG) kullanılır:

- `generateStaticParams`: Sayfalama (`[page]`) ve etiket (`tag/[tag]`) rotaları için derleme anında çalıştırılır.
- Toplam kayıt sayısı `DATA_PER_PAGE` (10) sabitine bölünerek kaç adet statik sayfa üretileceği hesaplanır (`utils/helper.ts` içindeki `pageFill`).
- Tüm benzersiz etiketler tek bir dizide toplanır ve her etiket için ayrı rota üretilir.

Vercel varsayılan modunda bu sayfalar ISR ile yenilenir. `DEPLOY_TARGET=github-pages` seçildiğinde ise aynı `generateStaticParams` çıktısı `out/` altına tamamen statik dosyalar olarak yazılır.

### 4.4 Güvenlik ve API Kotası Yönetimi

- **Anahtar Güvenliği:** `AIRTABLE_API_KEY` değişkeni `NEXT_PUBLIC_` ön eki taşımaz. Sadece sunucu tarafında (Node.js derleme ortamında) çalışır ve istemci bundle'ına kesinlikle dahil edilmez. GitHub Pages dağıtımında da anahtar yalnızca GitHub Actions secret'ı olarak build ortamına verilir.
- **Kota Aşımını Önleme:** Airtable standart API'si saniyede 5 istek limiti uygular. Feyz.li, `next: { revalidate: 21600 }` ile Next.js Data Cache'i kullanarak Airtable'a gönderilen istek sayısını minimize eder.
- **Özyinelemeli Sayfalama (Pagination Offset):** 100 kayıttan fazla veri olduğunda Airtable yanıtındaki `offset` parametresi takip edilerek tüm veri kümesi tek bir derleme akışında eksiksiz biçimde toplanır.
- **Zaman Aşımı ve Sonsuz Döngü Koruması:** `FETCH_TIMEOUT_MS = 30000` (30 saniye `AbortController` zaman aşımı) ve `MAX_PAGINATION_DEPTH = 50` sınırı ile ağ gecikmeleri veya beklenmeyen sayfalama döngüleri engellenir.

---

## 5. Teşekkür ve Lisans (Credits & License)

- **Orijinal Proje & Tasarım:** Feyz.li, [Adem İlter](https://github.com/ademilter) tarafından geliştirilen açık kaynaklı [`feyz`](https://github.com/ademilter/feyz) projesinin modernize edilmiş bir fork'udur.

| Dosya | Lisans | Kapsam |
|---|---|---|
| [`LICENSE`](./LICENSE) | MIT (Copyright (c) 2020 Adem ilter, Copyright (c) 2026 Özgür Ulukır) | Bu fork'taki tüm yazılım, bileşen ve altyapı kodları |
| [`LICENSE-website.md`](./LICENSE-website.md) | MIT (Copyright (c) 2020 Adem ilter) | Orijinal upstream `feyz` web sitesi kodlarının korunan lisans dosyası (`LICENSE` ile aynı MIT koşullarını taşır; tarihsel atıf olarak tutulur) |
| [`LICENSE-posts.md`](./LICENSE-posts.md) | All Rights Reserved (Copyright (c) Adem ilter) | Orijinal Airtable üzerindeki yazılar, içerikler ve alıntılar |

