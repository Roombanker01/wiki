# RBF Protokolü

Protokol sürümü: V1.0.3

Yayın tarihi: 2025-3-12

## 1. RBF protokolüne giriş

Kablosuz iletişim teknolojisi geliştikçe uzun menzilli, düşük güç tüketimli ve yüksek güvenlikli iletişim protokollerine duyulan ihtiyaç artmaktadır. RBF teknolojisi bu ihtiyaçları karşılamak üzere geliştirilmiştir. Çift yönlü bir kablosuz iletişim protokolü olarak birçok alanda uygulama değeri sunar. Akıllı ev güvenlik sistemlerinde Ev Güvenlik Hub'ı ile kablosuz çevre birimleri arasında güvenilir iletişim sağlar. Mağazalar gibi ticari alanlarda geniş bir kapsama alanı sunarak güvenlik sisteminin kararlı çalışmasına yardımcı olur. Yaygın ZigBee ve LoRa standart protokolleriyle karşılaştırıldığında RBF; uzun menzil, yüksek güvenlik ve hızlı veri aktarımının yanı sıra düşük güç tüketimiyle konutlar ve küçük/orta ölçekli ticari alanlardaki izinsiz giriş alarmı ve akıllı ev uygulamaları için uygundur.

Dusun IoT bünyesinde akıllı ev güvenliği alanında çalışan yenilikçi bir şirket olan Hangzhou Roombanker Technology, kablosuz iletişim alanındaki deneyimiyle kendine özgü RBF protokol yığınını geliştirmiş ve akıllı ev güvenliği ile ilgili alanlara yeni çözümler sunmuştur.

## 2. RBF protokolü nedir?

RBF, TDMA (Zaman Bölmeli Çoklu Erişim) alıcı-verici yöntemini kullanan Sub-1G iletişim teknolojisidir. Uzun menzilli, düşük güç tüketimli ve yüksek güvenlikli yerel ağ iletişimi için tasarlanmıştır.

**Temel özellikler:**

- Güçlü parazit direnci: TDMA (Zaman Bölmeli Çoklu Erişim) yöntemini kullanır ve 50 FM kanalını destekler.
- Uzaktan iletişim: Etkili iletişim menzili 3,5 km'ye kadar çıkabilir.
- Yüksek güvenlik: AES-CCM veri şifrelemesi kullanır.
- Güç uyarlaması: Gerçek kullanım koşullarına göre gücü otomatik ayarlayarak tüketimi optimize eder; statik güç tüketimi 2 uA'den düşüktür.
- Yüksek güvenilirlik: Protokol basit, güvenilir ve genişletilebilir yapıdadır.
- Tamamen bağımsız geliştirme: Bağımsız fikrî mülkiyet haklarına sahiptir.
- Kolay kurulum: RTOS ve OpenWRT gibi birden fazla işletim sistemine uyarlanabilir. Standart MQTT protokolüyle bulut sunucusuna hızlı bağlantı sağlar.

## 3. RBF protokolü ağ topolojisi

Protokol öncelikle yıldız ağ topolojisini destekler. Ağda RFM ve Gateway–HUB olmak üzere iki rol bulunur. Bulut sunucusuyla iletişim, bu protokolün kapsamı dışında kalan özel uygulama hizmetleriyle gerçekleştirilir.

Sonraki protokol sürümlerinde tekrarlayıcı düğümler (Repeater Node) eklenecektir.

![image-20250507104254401](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507104254401.png)

## 4. RBF protokol mimarisi

Protokol uygulamasının ağ mimarisi aşağıdaki şekilde gösterilmiştir. Alt katmandan üst katmana fiziksel katman, bağlantı (MAC) katmanı, ağ katmanı ve uygulama katmanından oluşur:

- **Fiziksel katman:** Silicon Labs RF çipini temel alır. RBF protokolü, veri iletişimi için FSK ve FHSS modülasyon yöntemlerini kullanır.
- **Bağlantı katmanı:** Gönderme ve alma mantığını yürütür; yeniden iletim, çarpışma algılama ve ağa erişim gibi işlevler sağlar. Üstteki ağ katmanına arayüz sunar; böylece ağ katmanı, RF işlemlerinin nasıl yürütüldüğünü bilmeden ilgili işlemleri gerçekleştirebilir.
- **Ağ katmanı:** Ağ protokolü kontrolü, veri paketleme ve paket açma, ağ adresi çözümleme, çeşitli modların yönetimi ve veri şifrelemesinden sorumludur.
- **Uygulama katmanı:** Çevre birimi yönetimi, API arayüzü ve OTA güncelleme gibi belirli iş mantıklarını içerir.

![image-20250507104329245](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507104329245.png)

### 4.1. Fiziksel katmana giriş

RBF protokolünün fiziksel katmanındaki geçerli en yüksek mesaj uzunluğu şimdilik 255 bayttır.

FSK, taşıyıcı frekansını değiştirerek dijital sinyalleri temsil eden bir modülasyon teknolojisidir; örneğin farklı frekanslar “0” ve “1” değerlerini gösterebilir. Uygulaması kolaydır ve parazit direnci yüksektir. Kablosuz iletişim ve ses iletişimi gibi alanlarda kullanılır.

DSSS, kablosuz iletişimde kullanılan bir yayılı spektrum teknolojisidir. İletilecek sinyali yüksek hızlı bir sözde rastgele diziyle modülo-2 toplama işlemine tabi tutarak sinyal spektrumunu genişletir. Parazit direnci, gizlilik ve çoklu erişim kapasitesi sunar.

### 4.2. Bağlantı katmanına (MAC katmanı) giriş

#### 4.2.1. Ağ el sıkışması

Geliştiriciler, SDK arayüzünü kullanarak cihazın hedef ağa katılmasını kolayca sağlayabilir. Bu işlev güvenilir ağ erişimi sunar, cihazın ağa hızlı ve doğru biçimde bağlanmasına yardımcı olur ve sonraki veri alışverişi ile işlevlerin çalışması için temel oluşturur.

Ağa katılım akış şeması aşağıdadır:

![image-20250507104407745](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507104407745.png)

#### 4.2.2. Çarpışma algılama

Çarpışma algılama mekanizmasında donanım, gürültü taban seviyesini sabit tutar. RFM, sinyal gücündeki değişime göre mevcut kanalın boş olup olmadığını belirler. Kanal boşsa veriyi paketleyip gönderir; meşgulse geri çekilir. Kanal sürekli meşgulse zaman aşımına kadar geri çekilme sürer.

![image-20250507104416381](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507104416381.png)

#### 4.2.3. Zaman Bölmeli Çoklu Erişim

![Zaman bölmeli çoklu erişim](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507104429701.png)

Hub, yayın veya yanıt yoluyla kanalları (birim: ms) planlayabilir. Planlama aralığı baud hızına bağlıdır.

Yaklaşık hesaplama formülü: `((6+4) bayt × 4 önsöz + 66 bayt yük) × 8 / kbps × 2 + 5 ms`

Onay gecikmesi (TBT) + 5 ms koruma aralığı:

1. 42 kbps: 20 ms × 2 + 5 + 5 = 50 ms
2. 10 kbps: 84.8 ms × 2 + 5 + 5 = 180 ms; önsöz ve yük uzunluğu 1/4'e düşürülür.
3. 2.4 kbps: 353 ms × 2 + 5 + 5 = 720 ms; önsöz ve yük uzunluğunun 1/16'ya düşürülmesi gerekir.

### 4.3. Ağ katmanına giriş

RBF protokolü dört alt ağ modunu destekler:

- **Mod A:** En düşük güç tüketimli moddur. Uç düğüm, gerektiğinde olay bildirimi oluşturur ve kanala erişmek için yarışır. Hub yanıt verdiğinde aşağı bağlantı verilerini önbelleğe alır. Yalnızca olay bildirirken uyanır, diğer zamanlarda uyur.
- **Mod B:** Eşzamanlı yukarı bağlantı modudur. Uç düğümün düzenli aralıklarla veri göndermesi ve Hub ile zamanı ve zaman dilimini eşitlemesi gerekir.
- Rastgele dizi frekans atlaması ve TDMA desteği sistem kapasitesini önemli ölçüde artırır.
- **Mod C:** Eşzamanlı izleme modudur. Mod B temel alınarak, düşük güç tüketimli uç düğümlerin gerçek zamanlı aşağı bağlantı ihtiyacı için uç düğüm düzenli aralıklarla alım penceresi açar. Eşzamanlı uyanma izleme aralığı 2 saniyedir; ortalama akım 38.4 kbps'de < 10 uA'dir.
- **Mod D:** Güç tüketimine duyarlı olmayan uç düğümler için tam hızlı çalışma modudur. Hub ile simetrik çift yönlü iletişim ve en hızlı aşağı bağlantı sağlar.

Mod A, B ve C düşük güç tüketimli cihazlara; Mod D ise sürekli güç alan cihazlara uygundur.

Bu dört ağ modunun temel süreçleri RFM'nin etkin raporlaması, Hub'ın etkin gönderimi ve veri yayınıdır:

#### 4.3.1. RFM'nin otomatik raporlaması

Etkin raporlama modu çift yönlü iletişimi destekler ancak RFM uç cihazı tarafından başlatılmalıdır. Uç cihaz mesaj gönderdikten sonra kısa süreli bir alım penceresi açar. Hub bu pencere içinde yanıt vermeli veya komut göndermelidir.

![image-20250507104748331](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507104748331.png)

#### 4.3.2. Hub'ın bilgi göndermesi

Hub, sürekli güç alan cihaza doğrudan bağlanabilir ve bu cihazla noktadan noktaya iletişimi başlatarak gerçek zamanlı çift yönlü iletişim kurabilir.

![image-20250507104801847](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507104801847.png)

#### 4.3.3. Veri yayını

Geliştiriciler yayın işleviyle cihaz verilerini yayınlayabilir. Birden fazla cihazın birlikte çalışması gereken senaryolarda eşzamanlı yayın, tüm cihazların aynı komut veya veriyi almasını sağlayarak sistemin veri iletim verimliliğini artırır.

![image-20250507104826348](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507104826348.png)

### 4.4. Uygulama katmanına giriş

#### 4.4.1. OTA güncellemesi

Geliştiriciler, cihaz donanımını elle değiştirmeden veya karmaşık çevrimdışı işlemler yapmadan cihaz yazılımını uzaktan güncelleyebilir. Güncelleme akışı aşağıdadır.

![image-20250507104836711](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507104836711.png)

#### 4.4.2. Düşük güç yönetimi

**Düşük güç moduna girme/çıkma:** Farklı uygulamalardaki güç tüketimi gereksinimlerini karşılamak için cihazların düşük güç moduna girip çıkmasını sağlayan arayüzler sunulur. Cihazın yoğun veri işlemesi veya iletişim kurması gerekmediğinde geliştirici ilgili arayüzü çağırarak güç tüketimini azaltabilir ve pil ömrünü uzatabilir. Normal çalışmaya dönmesi gerektiğinde arayüz çağrılarak cihaz düşük güç modundan çıkarılır ve işlemlere ve komutlara zamanında yanıt vermesi sağlanır.

## 5. RBF protokolü uygulamaları

### 5.1. Roombanker akıllı alarm kiti

Roombanker akıllı alarm kiti, Hangzhou Roombanker Technology tarafından RBF protokol yığını temelinde geliştirilmiş kapsamlı bir akıllı ev çözümüdür. Kapı ve pencere sensörleri, izinsiz giriş algılama sensörleri, alarmlar ve akıllı kontrol cihazları gibi çeşitli ürünleri bir araya getirir. Sistemin temelindeki özel RBF iletişim protokolü; uzun menzili, güçlü sinyal erişimi ve düşük güç tüketimiyle cihazların verimli şekilde birlikte çalışmasını sağlar. Ana kontrol merkezi aracılığıyla ev ortamı izlenip otomatik olarak yönetilebilir. Kullanıcılar mobil uygulamadan her yerden uzaktan kontrol ve izleme yaparak evlerinin güvenlik durumunu görebilir. Örneğin kapı ve pencere sensörleri beklenmedik bir açılma algıladığında alarm sinyali RBF protokol yığını üzerinden ana kontrol merkezine iletilir; merkez bu bilgiyi kullanıcının telefonuna gönderir ve alarmı etkinleştirir.

![image-20250507104940872](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507104940872.png)

### 5.2. Roombanker akıllı ticari güvenlik çözümü

Hangzhou Roombanker Technology, RBF protokol yığınını kullanarak perakende mağazaları, ticari ofisler ve benzeri alanlar için akıllı güvenlik çözümleri sunar. Akıllı kameralar ve izinsiz giriş dedektörleri gibi RBF tabanlı cihazlar ticari alanların kapsamlı biçimde izlenmesini sağlar. RBF protokolünün uzun menzilli iletişim özelliği, büyük binalardaki cihazların kontrol merkeziyle kararlı bağlantı kurmasına yardımcı olur. Örneğin büyük bir alışveriş merkezinde farklı katlara ve alanlara yerleştirilen cihazlar izleme verilerini protokol yığını üzerinden kontrol merkezine iletir. Yöneticiler güvenlik durumunu takip edip olası tehlikelere hızla yanıt verebilir.

![image-20250507105113552](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250507105113552.png)

## 6. RBF protokolü sürüm planı

Mevcut RBF protokol sürümü V1.0.3'tür. Roombanker Technology, protokolü geliştirmeyi sürdürerek sonraki sürümlerde tekrarlayıcı düğümler, veri sıkıştırma ve yayılı spektrum teknolojisi eklemeyi planlamaktadır.

| Protokol sürümü | Açıklama | Yayın tarihi |
| --- | --- | --- |
| V1.0.0 | BETA sürümü, şirket içi test sürümü | 2023-1-5 |
| V1.0.1 | OTA güncellemesi desteği, eşzamanlama isteği türünün eklenmesi ve toplu eşzamanlamanın eklenmesi | 2024-1-10 |
| V1.0.2 | PIR ve su vanası alt cihaz nesne modeli uygulamaları eklendi; eşzamanlı yayın çift yönlü yayına dönüştürüldü; noktadan noktaya çalışma ve sonuç döndürme desteklendi | 2023-3-20 |
| V1.0.3 | Dış mekan alarmının çalışma durumu ışığı aralığı yeniden tanımlandı; üretim testi eklendi ve RBF protokol değiştirme desteklendi | 2025-3-12 |
| V2.0.0 | Protokol ağ topolojisine uzun mesafe genişletmesi için tekrarlayıcı düğümler eklenecek | Yayımlanacak |
| V3.0.0 | Veri sıkıştırma oranı artırılacak, protokol yayılı spektrumu eklenecek ve görüntü aktarımı desteklenecek | Yayımlanacak |

## 7. Terim açıklamaları

**PANEL:** Bu belgede özellikle IoT Hub cihazını ifade eder.

**HUB:** Bu belgede, yıldız ağındaki merkezi toplama düğümünü ifade eder; PANEL'e entegre edilmiştir.

**RFM:** RBF protokolünü kullanan uç düğümü ifade eder.
