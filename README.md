# ETAP Chrome Yardımcısı

🇹🇷 **Türkçe** | 🇬🇧 [English](README.en.md)

Sürüm 1.0.0 · [GPL-3.0-only](LICENSE)

ETAP Chrome Yardımcısı, etkileşimli tahtalarda Google Chrome ile açılan web sayfalarındaki metinleri parmakla seçmeyi, seçim başlangıç ve bitişini düzeltmeyi ve panoya kopyalamayı kolaylaştıran açık kaynaklı bir Chrome uzantısıdır.

Bu ilk genel yayın için DEB paketinin sürümü **1.0.0** olarak güncellenmiştir. İmzalı Chrome uzantısının kendi sürümü **0.2.12** ve görünen adı **Chrome Metin Seçimi** olarak korunmaktadır; uzantının kimliği, imzası ve işlevleri değiştirilmemiştir.

## 📥 İndirme ve Kurulum

[![DEB indir](https://img.shields.io/badge/DEB%20İndir-v1.0.0-blue?style=for-the-badge&logo=debian)](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases/download/v1.0.0/chrome-metin-secimi_1.0.0_all.deb)

- [chrome-metin-secimi_1.0.0_all.deb](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases/download/v1.0.0/chrome-metin-secimi_1.0.0_all.deb)
- [SHA256SUMS](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases/download/v1.0.0/SHA256SUMS)
- [Tüm sürümler](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases)

İndirdiğiniz DEB dosyasına çift tıklayarak grafik paket yöneticisiyle kurabilirsiniz. Alternatif olarak dosyanın bulunduğu klasörde terminal açarak çalıştırın:

```bash
sudo apt install ./chrome-metin-secimi_1.0.0_all.deb
```

İndirilen paketi doğrulamak için DEB ile aynı klasöre `SHA256SUMS` dosyasını indirin ve şu komutu çalıştırın:

```bash
sha256sum -c SHA256SUMS
```

Kurulumdan sonra görüntülenen bilgilendirme penceresindeki adımları izleyin ve tahtayı yeniden başlatın. **Yeniden başlat** seçeneği, paket yöneticisi işlemini tamamladıktan sonra sistemin yeniden başlatılmasını ister. **Tamam** seçeneği tek başına yeniden başlatma yapmaz. Etkin bir masaüstü oturumu yoksa bildirim ilk oturum açılışında gösterilmek üzere hazırlanır.

Başka bir kullanıcı tarafından yönetilen cihazlarda kurulum için gerekli izinleri alınız. Paket, Google Chrome'un yerel harici uzantı kurulum dizinine imzalı uzantıyı kaydeder. Chrome sürümü, kuruluş politikaları ve tarayıcı ayarları uzantıya izin verilmesini veya kullanıcı onayını gerektirebilir.

## ✨ Özellikler

- Parmakla sürükleyerek web sayfasında metin seçme.
- Büyük **Baş** ve **Son** tutamaçları ile seçimi düzeltme.
- Seçimi panoya kopyalama.
- Taşınabilir işlem paneli; normal kullanımda panel görünmez.
- Araç çubuğu simgesi, **Vazgeç** düğmesi veya **Esc** ile seçim modundan çıkma.
- Chrome'un izin verdiği yerel HTML dosyalarında çevrimdışı kullanım.
- Uzantı içinde Türkçe kullanım ve sorun giderme sayfaları.

## 🖥️ Sistem Gereksinimleri

- Pardus ETAP veya uyumlu Debian tabanlı Linux dağıtımı.
- Google Chrome (Manifest V3 destekli).
- Paket bağımlılıkları: `python3`, `zenity`, `systemd`.
- Grafik masaüstü oturumu ve dokunmatik ekran (etkileşimli tahta kullanımı için).

Paket mimarisi `all` olsa da uyumluluk kurulu Google Chrome, dağıtım ve cihaz yapılandırmasına bağlıdır. Kurulumda yönetici yetkisi gerekir. Bu sürüm Windows veya macOS için paketlenmemiştir. Paket uygulamalar menüsüne ayrı bir kısayol eklemez.

## 📖 Kullanım

1. Google Chrome ile metin içeren bir web sayfası açın.
2. Araç çubuğundaki Chrome Metin Seçimi uzantısının **C** simgesine dokunun. Görünmüyorsa yapboz simgeli Uzantılar menüsünden uzantıyı sabitleyin.
3. Parmağınızı metnin başından sonuna kaldırmadan sürükleyin.
4. Gerekirse **Baş** ve **Son** tutamaçlarını sürükleyerek seçimi düzeltin.
5. **Seçimi kopyala** düğmesine dokunun ve metni istediğiniz alana yapıştırın.
6. Kopyalamadan çıkmak için **Vazgeç**, uzantı simgesi veya klavyeden **Esc** kullanın.

İşlem panelini **Beni taşı** düğmesinden sürükleyerek taşıyabilirsiniz. Bilgi sayfasına paneldeki **i** ile erişebilirsiniz. Seçim modu açıkken parmakla sürükleme seçimi sağlar; normal kaydırmaya dönmek için seçim modundan çıkın.

![Metin seçimi kullanım örneği](extension/images/kullanim.png)

### Yerel HTML dosyaları

Bilgisayarınızdaki HTML dosyalarında kullanabilmek için Chrome'da **Uzantılar → Uzantıları yönet → Chrome Metin Seçimi → Ayrıntılar → Dosya URL’lerine erişime izin ver** seçeneğini açın ve ilgili sayfayı yenileyin. Bu izin normal web sayfalarında gerekli değildir.

### Kaldırma

```bash
sudo apt remove chrome-metin-secimi
```

Chrome'u kapatıp yeniden açarak uzantı durumunu kontrol edin. Uzantı veya kullanıcı profilindeki yerel durum/bildirim kayıtları ayrı olarak kalabilir.

## 🔒 Gizlilik ve İzinler

Uzantı Manifest V3 kapsamında `activeTab`, `scripting`, `clipboardWrite` ve `storage` izinlerini kullanır. Seçim, kullanıcı araç çubuğundaki uzantı simgesini etkinleştirdiğinde ilgili sekmede çalışır. Seçilen metin kullanıcı isteğiyle panoya yazılır. Uzantı, yerel depolamada sürüm ve hata tanılama bilgileri tutabilir. İncelenen kaynak kodunda uzaktaki sunucuya veri gönderme veya telemetri özelliği bulunmaz.

DEB paketi sistem genelinde harici uzantı kayıt dosyası ve otomatik başlangıç bildirim girdisi ekler. Kurulum sonrası bildirim kullanıcı oturumunda çalışır; yeniden başlatma, kullanıcının ilgili seçeneği seçmesiyle istenir.

## 🛠️ Kaynak Kod ve Paket Oluşturma

- `extension/`: Chrome uzantısının kaynak kodu ve görselleri.
- `package/`: Debian paketinin dosya yapısı, kurulum/kaldırma betikleri ve orijinal imzalı CRX.
- `build.sh`: Kaynakların CRX içeriğiyle uyumunu kontrol ederek Debian paketi oluşturan betik.

Debian tabanlı bir sistemde Python 3 ve `dpkg-deb` ile, bu depo klasöründe çalıştırın:

```bash
sh build.sh
```

Oluşan paket `dist/` klasöründedir. Bu işlem mevcut imzalı CRX'i yeniden kullanır; uzantıyı yeniden imzalamaz. Kurulumda kullanılan CRX ile `extension/` içeriği uyuşmuyorsa betik durur. İmzalama özel anahtarı yayımlanmamıştır: uzantının değiştirilmiş kaynaklarını paketlemek için yeni bir imza gerekir. Farklı bir imzalama anahtarı uzantı kimliğini de değiştirir; harici uzantı kayıt dosyası buna göre güncellenmelidir. Oluşturulan DEB'in bayt düzeyinde yayımlanmış orijinal dosyayla aynı olması garanti edilmez.

## ⚠️ Bilinen Sınırlamalar ve Test Durumu

- Chrome içindeki PDF görüntüleyicisi ve özel Chrome sayfaları (ayarlar, yeni sekme, bağlantı hatası vb.) desteklenmez.
- Çerçevelere ve özel web arayüzlerine göre metin seçimi davranışı değişebilir.
- Yerel HTML dosyalarında yukarıdaki dosya erişim izni gerekir.
- Tarayıcı veya kuruluş politikaları Chrome Web Mağazası dışından uzantı kurulumunu kısıtlayabilir.
- Yayın sırasında paket ve CRX arşiv bütünlüğü, kaynak dosyaları ve betiklerin sözdizimi statik olarak kontrol edilmiştir. Gerçek bir ETAP tahtasında kurulum ve çalışma testi yapılmamıştır. Paket içindeki özgün `KULLANIM.txt` eski 0.2.5 sürüm başlığını taşımaktadır; 1.0.0 DEB paketinde yalnızca paket sürümü değiştirilmiştir; özgün veri arşivi aynen korunmuştur.

## 📄 Lisans

Projenin özgün kaynak kodu ve belgeleri [GNU Genel Kamu Lisansı, yalnızca sürüm 3 (GPL-3.0-only)](LICENSE) altında sunulmuştur. Üçüncü taraf unsurları için [NOTICES.md](NOTICES.md) dosyasına bakın.

## 💬 Geri Bildirim

Hataları ve geliştirme önerilerini [Issues](https://github.com/uygunerdemm/ETAPChromeYardimcisi/issues) bölümünden paylaşabilirsiniz.

**Geliştirici:** Erdem Uygun ([@uygunerdemm](https://github.com/uygunerdemm))

Projenin geliştirilmesinde yapay zekâ desteğinden yararlanılmıştır.
