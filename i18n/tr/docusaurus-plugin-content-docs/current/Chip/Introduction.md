# **RBF SIP Çipi**

## 1. RBF SIP çipine giriş

Moore sonrası dönemde, tümleşik devre üretim süreçleri fiziksel sınırlara ve ticari açıdan uygulanabilirlik sınırlarına yaklaşmaktadır. Bu nedenle sektör, paketleme aşamasına giderek daha fazla önem veriyor; gelişmiş paketleme teknolojileri de güncel araştırma alanlarının başında geliyor.

Güvenlik alarmı sektöründe yeni bir marka olan Roombanker, kablosuz dar bant protokolleri ve anten donanımı tasarımı üzerine çalışmaktadır. RB4331/RB8681/RB9151 serisi RBF SIP sistem düzeyinde gelişmiş paketleme çipi; ana kontrol çipini, RF ön ucunu, güç yönetimini ve diğer donanım devrelerini SIP paketleme teknolojisiyle yüksek düzeyde entegre eder. Sistem performansının sürekli geliştirilmesine katkıda bulunur ve uç cihaz üreticilerinin küçük, hafif ve ince bileşenler ile sistem entegrasyonu ihtiyaçlarını karşılar.

## 2. RBF SIP çipinin özellikleri ve avantajları

**Temel özellikler ve avantajlar:**

- RBF SIP çipi, ana kontrol çipi, RF ön ucu ve güç yönetimi olmak üzere üç temel devreyi 10 mm × 10 mm boyutundaki yüksek düzeyde entegre bir pakette birleştirir. Paket hacmini önemli ölçüde azaltır, kart alanında %40'tan fazla tasarruf sağlayabilir ve küçük uç cihazların tasarımına uygundur.
- RBF SIP çipi, SoC'den farklı olarak kart düzeyinde bileşen yerleşimi ve hat yönlendirmesi gereksinimini azaltır. Böylece tasarım, doğrulama ve hata ayıklama karmaşıklığını düşürür, sistem geliştirme süresini ve ürünün pazara çıkış süresini kısaltabilir.
- Güvenlik alarm sensörlerinin tümleşik devre sistemlerinde RBF SIP kullanımı, SoC tabanlı çözümlere kıyasla sistem tasarımı ve üretim maliyetlerini azaltabilir.
- Dahili kablosuz ön uç devresi bulunur. Kullanıcıların yalnızca harici eşleştirme devrelerini bağlaması gerekir. Bu sayede güçlü kablosuz performansı ve 3500 m'ye kadar iletişim menzili elde edilebilir; çeşitli ülkelerin kablosuz sertifikasyon standartları karşılanabilir.
- Mekanik ve kimyasal korozyona karşı dayanıklıdır ve yüksek güvenilirlik sunar.
- Paket yapısı sayesinde çip içi bağlantı yolları ve elektriksel performans optimize edilmiştir. Bekleme akımı yalnızca 700 nA'dir. Düşük güç tüketimi, pille çalışan uygulamalara uygundur ve sık pil değiştirmenin zor olduğu, geniş alanlara dağılmış IoT sensör düğümlerinin pil ömrünü uzatır.
- -40°C ile 85°C arasındaki geniş sıcaklık aralığında kararlı çalışabilir ve farklı çevre koşullarına uyum sağlar.

## 3. RBF SIP çipi donanım arayüzüne giriş

### 3.1. Çip paketi

RBF SIP çipi LGA28 paket kullanır. Çip boyutu yalnızca 10 mm x 10 mm x 1.72 mm'dir.

![image-20250403173257605](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250403173257605.png)

![image-20250507135701215](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507135701215.png)

### 3.2. Çip pin tanımları

RBF SIP çipi 1.71 V~3.8 V DC geniş aralıklı giriş gerilimini destekler, yapılandırılabilir 21 GPIO portuna sahiptir ve ADC, ACMP, VDAC, SPI, I2C, UART, PWM ve PDM gibi donanım arayüzlerini destekler. RF çıkış gücü 20 dBm'ye kadar ulaşır.

![image-20250507135649461](https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/RBF-Chip/top_view.png)

| Pin numarası | Pin adı | G/Ç türü | İşlev |
| --- | --- | --- | --- |
| 0 | GND | P | Çipin ısı yayıcı pedi |
| 1 | VCC | P | Çip güç kaynağının pozitif ucu |
| 2 | GND | P | Çip güç kaynağı toprağı |
| 3 | PD3 | I/O | Yapılandırılabilir GPIO portu |
| 4 | PD2 | I/O | Yapılandırılabilir GPIO portu |
| 5 | GND | P | Çip güç kaynağı toprağı |
| 6 | GND | P | Çip güç kaynağı toprağı |
| 7 | PC0 | I/O | Yapılandırılabilir GPIO portu |
| 8 | PC1 | I/O | Yapılandırılabilir GPIO portu |
| 9 | PC2 | I/O | Yapılandırılabilir GPIO portu |
| 10 | PC3 | I/O | Yapılandırılabilir GPIO portu |
| 11 | PC4 | I/O | Yapılandırılabilir GPIO portu |
| 12 | PC5 | I/O | Yapılandırılabilir GPIO portu |
| 13 | PC6 | I/O | Yapılandırılabilir GPIO portu |
| 14 | PC7 | I/O | Yapılandırılabilir GPIO portu |
| 15 | RST | I | Çip sıfırlama pini; düşük seviye etkindir |
| 16 | PB0 | I/O | Yapılandırılabilir GPIO portu |
| 17 | PB1 | I/O | Yapılandırılabilir GPIO portu |
| 18 | GND | P | Çip güç kaynağı toprağı |
| 19 | ANT | I/O | RF anten arayüzü |
| 20 | PB0 | I/O | Yapılandırılabilir GPIO portu |
| 21 | PB1 | I/O | Yapılandırılabilir GPIO portu |
| 22 | PB2 | I/O | Yapılandırılabilir GPIO portu |
| 23 | PB3 | I/O | Yapılandırılabilir GPIO portu |
| 24 | PB4 | I/O | Yapılandırılabilir GPIO portu |
| 25 | PB5 | I/O | Yapılandırılabilir GPIO portu |
| 26 | PB6 | I/O | Yapılandırılabilir GPIO portu |
| 27 | PB7 | I/O | Yapılandırılabilir GPIO portu |
| 28 | PB8 | I/O | Yapılandırılabilir GPIO portu |

## 4. RBF SIP çipinin sektör uygulamaları

Düşük güç tüketimi, kararlılık, yüksek entegrasyon ve güçlü kablosuz performans özellikleri sayesinde RBF SIP çipi, farklı sektörlerdeki donanım ürünlerinin tasarımı ve geliştirilmesi için uygundur. IoT kablosuz iletişim ağları kurmak üzere ağ geçitlerinde ve alt cihazlarda kullanılabilir.

![image-20250507135430809](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507135430809.png)

### 4.1. Kablosuz güvenlik

RBF SIP çipi, kablosuz güvenlik sistemlerinin temel bileşeni olarak kapı ve pencere sensörleri, PIR sensörleri ve duman dedektörleri gibi çeşitli sensörleri birbirine bağlar. Sensörlerden toplanan bilgiler kararlı kablosuz iletişimle kontrol merkezine veya kullanıcı cihazına iletilir. Kapı/pencere beklenmedik biçimde açıldığında, PIR sensörü izinsiz girişi algıladığında veya duman dedektörü tetiklendiğinde sistem hızla alarm verebilir. Akıllı kapı kilidi uygulamalarında çip, kilit ile kablosuz Hub arasında bağlantı kurar; uzaktan kilit açma ve açılma kayıtlarını tutma gibi işlevleri destekleyerek güvenliği ve kullanım kolaylığını artırır.

### 4.2. Akıllı binalar

RBF SIP çipleri; aydınlatma kontrol sistemlerinden çevresel izleme cihazlarına ve erişim kontrol sistemlerine kadar akıllı binaların çeşitli alanlarında kablosuz bağlantı sağlar. Aydınlatma kontrolünde sensörler, dimmerler ve anahtarlar arasında kablosuz veri alışverişi kurularak ışık seviyesi ortam aydınlığına ve insan hareketlerine göre ayarlanabilir. Çevresel izleme sistemleri sıcaklık, nem ve hava kalitesi verilerini toplayıp yönetim sistemine iletir. Erişim kontrolünde kablosuz kart ve yüz tanıma gibi kimlik doğrulama yöntemleri desteklenir; giriş kayıtları yönetim ve güvenlik amacıyla gerçek zamanlı yüklenebilir. Modern ofislerde çalışanlar toplantı odalarını mobil uygulamadan ayırtabilir; geldiklerinde erişim kontrolü açılır ve aydınlatma ile klima sistemleri otomatik ayarlanabilir.

### 4.3. Endüstriyel Nesnelerin İnterneti

RBF SIP çipi, fabrika ekipmanlarının uzaktan izlenmesi ve yönetilmesinde önemli bir rol oynar. Basınç, sıcaklık ve titreşim sensörleri gibi endüstriyel sensörlerle ve aktüatörlerle bağlantı kurarak ekipman sıcaklığı, basıncı ve hızı gibi çalışma verilerini toplar ve izleme merkezine iletir. Bir arıza veya olağan dışı durum algılandığında sistem personele bakım uyarısı vererek arızadan kaynaklanan üretim kesintilerini önlemeye yardımcı olur. Otomotiv fabrikalarında üretim hattındaki robotlar ve ekipmanlar gerçek zamanlı izlenip uzaktan kontrol edilebilir; enerji sektöründe petrol boru hatları ve güç ekipmanları izlenerek enerji arzının kararlılığı desteklenebilir.

### 4.4. Akıllı tarım

RBF SIP çipi; toprak nemi sensörleri, meteoroloji istasyonları ve akıllı sulama ekipmanlarını bağlayabilir. Toprak nemi ve hava durumu verilerini gerçek zamanlı toplar; bu verilere göre sulama sistemini ve su miktarını otomatik kontrol ederek hassas sulama, su tasarrufu ve ürün verimi artışına yardımcı olur. Seralarda sıcaklık, nem ve ışık gibi parametreler izlenerek havalandırma, gölgeleme ve ek aydınlatma ekipmanları ayarlanabilir; böylece bitkiler için uygun gelişme koşulları oluşturulur.

## 5. RBF SIP çipi geliştirme kaynakları

Roombanker, donanım referans tasarımları ve sektöre yönelik yazılım SDK'sı sağlar. Müşteriler, RBF protokolünü destekleyen ürünleri kendi ağ geçitlerine entegre edebilir. RTOS ve OpenWRT sistemlerinde aynı RBF Hub SDK arayüzleri kullanılır; bu da geliştirme çalışmalarını kolaylaştırır.

### 5.1. Zengin API arayüzleri

RBF HUB SDK çeşitli arayüzler sunar. Başlatma ve yapılandırma için `RBF_INIT()` protokol yığınını başlatır; `RFB_DELINIT()` yazılım kapanırken veya RBF işlevine artık ihtiyaç olmadığında kaynakları serbest bırakıp sistem yükünü azaltır; `RBF_SET_PORT()` protokol yığını ile RBF HUB modülü arasındaki iletişim için fiziksel arayüzü (genellikle seri port) ayarlar. Ağ yönetiminde yerel kayıt, MAC adresiyle kayıt ve SN ile kayıt yöntemleri bulunur. Yerel kayıt, çok sayıda cihazın ağa hızla eklenmesi için uygundur; işlem AP panelinden komut gönderilerek başlatılabilir. MAC adresi veya SN ile kayıt, tek bir cihazı doğrudan eklemek için kullanılır; kullanıcı cihazın MAC adresini veya SN numarasını aldıktan sonra RBF HUB'a bildirerek kaydı tamamlayabilir.

Cihaz kontrolünde `RBF_DEVICE_LED_INDICATE_SET()` alt cihazın LED göstergesini uzaktan ayarlar. `RBF_DEVICE_IO_ALARM_SET()` G/Ç cihazlarını toplu olarak devreye alma veya devreden çıkarma işlemlerinde kullanılır; örneğin birden fazla PIR sensörü birlikte yönetilebilir. Yayın ve iletişim işlevleri eşzamanlı ve düzenli yayınları destekler. `RBF_START_FINDME()` / `RBF_STOP_FINDME()` Beni Bul eşzamanlı yayınını, `RBF_START_RSSI()` / `RBF_STOP_RSSI()` RSSI algılama eşzamanlı yayınını başlatıp durdurur; böylece cihazın yeri bulunabilir ve sinyal kalitesi ölçülebilir. Sürekli güç alan cihazlar için hızlı ve doğru veri iletimine yönelik noktadan noktaya iletişim de desteklenir. HUB yapılandırmasında `RBF_SET_FREQ()` ile farklı iletişim ortamlarına uyum sağlamak üzere HUB modülünün frekans bandı değiştirilebilir.

### 5.2. Kapsamlı geliştirme desteği

Çevrimiçi belge (`HTTP://111.229.174.251/RBFSDK/HTML/INDEX.HTML`) SDK kullanımı, arayüz parametreleri ve uygulama örneklerini açıklar. Çevrimdışı belge, yurt dışındaki web sayfası kısıtlamaları nedeniyle şu anda erişilemiyor; güncel bilgi için resmi kanallara başvurulabilir. SDK ayrıca ESP32 mikrodenetleyicisi için (`MAIN.C`, `RBFTEST.C`) örnek kodlar sağlar. Geliştiriciler bu kodları inceleyerek SDK'yı daha hızlı öğrenebilir ve geliştirme süresini kısaltabilir. Geliştirme sırasında sorun yaşanırsa Roombanker teknik destek ekibinden teknik rehberlik ve çözüm alınabilir.
