# ETAP Chrome Yardımcısı

🇹🇷 **Türkçe** | 🇬🇧 [English](README.en.md)

Sürüm 1.0.0 · [GPL-3.0-only](LICENSE)

ETAP Chrome Yardımcısı, Pardus ETAP kullanılan etkileşimli tahtalarda Google Chrome ile açılan web sayfalarındaki metinleri parmakla seçmeyi, seçimi düzeltmeyi ve kopyalamayı kolaylaştıran açık kaynaklı bir Chrome uzantısıdır.

## 📥 İndirme ve Kurulum

[![DEB indir](https://img.shields.io/badge/DEB%20İndir-v1.0.0-blue?style=for-the-badge&logo=debian)](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases/download/v1.0.0/chrome-metin-secimi_1.0.0_all.deb)

- [chrome-metin-secimi_1.0.0_all.deb](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases/download/v1.0.0/chrome-metin-secimi_1.0.0_all.deb)
- [SHA256SUMS](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases/download/v1.0.0/SHA256SUMS)
- [Tüm sürümler](https://github.com/uygunerdemm/ETAPChromeYardimcisi/releases)
- 🎬 [Kurulum Videosunu İzle](https://www.youtube.com/watch?v=AVm9tF8B00E)

İndirdiğiniz DEB dosyasına çift tıklayarak grafik paket yöneticisiyle kurabilirsiniz. Alternatif olarak dosyanın bulunduğu klasörde terminal açarak çalıştırın:

```bash
sudo apt install ./chrome-metin-secimi_1.0.0_all.deb
```

İndirilen paketi doğrulamak için DEB ile aynı klasöre `SHA256SUMS` dosyasını indirin ve şu komutu çalıştırın:

```bash
sha256sum -c SHA256SUMS
```

Kurulum tamamlandığında bilgilendirme penceresindeki adımları izleyin ve tahtayı yeniden başlatın.

Yönetilen cihazlarda gerekli kurulum yetkisine sahip olmalısınız. Chrome ayarları veya kurum politikaları nedeniyle uzantı için ek onay gerekebilir ya da kurulum engellenebilir.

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

Kurulum için yönetici yetkisi gerekir. Uzantı Chrome içinde çalışır; uygulamalar menüsünde ayrı bir kısayol oluşturulmaz.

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

Uzantı yalnızca kullanıcı tarafından etkinleştirilen sekmede metin seçimini sağlar ve kullanıcı istediğinde seçili metni panoya kopyalar. Tanılama bilgileri yerel olarak tutulabilir. İncelenen kaynak kodunda uzaktaki sunucuya veri gönderme veya telemetri özelliği bulunmaz.

## 🛠️ Kaynak Kod ve Paket Oluşturma

- `extension/`: Chrome uzantısının kaynak kodu ve görselleri.
- `package/`: Debian paketinin dosya yapısı, kurulum/kaldırma betikleri ve orijinal imzalı CRX.
- `build.sh`: Kaynakların CRX içeriğiyle uyumunu kontrol ederek Debian paketi oluşturan betik.

Debian tabanlı bir sistemde Python 3 ve `dpkg-deb` ile, bu depo klasöründe çalıştırın:

```bash
sh build.sh
```

Paket `dist/` klasöründe oluşturulur. Betik mevcut imzalı uzantıyı kullanır; kaynak değişiklikleri için yeniden imzalama ve gerekirse harici uzantı kayıt dosyasını güncelleme gerekir. İmzalama özel anahtarı yayımlanmamıştır.

## ⚠️ Bilinen Sınırlamalar ve Test Durumu

- Chrome içindeki PDF görüntüleyicisi ve özel Chrome sayfaları (ayarlar, yeni sekme, bağlantı hatası vb.) desteklenmez.
- Çerçevelere ve özel web arayüzlerine göre metin seçimi davranışı değişebilir.
- Yerel HTML dosyalarında yukarıdaki dosya erişim izni gerekir.
- Tarayıcı veya kuruluş politikaları Chrome Web Mağazası dışından uzantı kurulumunu kısıtlayabilir.
- Paket bütünlüğü ve kaynak kodları kontrol edilmiştir; 1.0.0 sürümü fiziksel ETAP tahtasında yeniden test edilmemiştir.

## 📄 Lisans

Projenin özgün kaynak kodu ve belgeleri [GNU Genel Kamu Lisansı, yalnızca sürüm 3 (GPL-3.0-only)](LICENSE) altında sunulmuştur. Üçüncü taraf unsurları için [NOTICES.md](NOTICES.md) dosyasına bakın.

## 💬 Geri Bildirim

Hataları ve geliştirme önerilerini [Issues](https://github.com/uygunerdemm/ETAPChromeYardimcisi/issues) bölümünden paylaşabilirsiniz.

**Geliştirici:** Erdem Uygun ([@uygunerdemm](https://github.com/uygunerdemm))

Projenin geliştirilmesinde yapay zekâ desteğinden yararlanılmıştır.
