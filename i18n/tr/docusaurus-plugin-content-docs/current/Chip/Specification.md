# RBF Kablosuz İletişim Çipi

## Ürün modeli: RB4331/RB8681/RB9151

**Sürüm geçmişi**

| Sürüm | Tarih | Güncelleme açıklaması |
| ---- | ---------- | ------------------- |
| 1.0  | 2025-04-03 | Yeni sürüm yayımlandı |
|      |            |                     |
|      |            |                     |

## 1. Ürün açıklaması

### 1.1 Temel özellikler

* Düşük güç tüketimli kablosuz sistem çipi (SoC)
* Sub-GHz 433/868/915 MHz modelleri mevcuttur
* 39 MHz ve 32.768 kHz saat kaynakları entegredir
* RF eşleştirme devresi ve anten tamamen entegredir
* Yük devresine sahip DC/DC dönüştürücü
* +20 dBm'ye kadar TX gücü
* Yüksek performanslı 32 bit 78 MHz ARM Cortex®-M33
* 512 kB Flash program belleği ve 64 kB RAM veri belleği
* Yapılandırılabilir 21 GPIO
* ADC, ACMP, VDAC, SPI, I2C, UART, PWM, PDM ve diğer arayüzler
* Güç kaynağı: 1.71-3.8 V
* Paket: LGA 10 x 10 x 1.72 mm
* Çalışma sıcaklığı aralığı: -40 ºC ile 85 ºC arası

![image-20250403173257605](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250403173257605.png)


### 1.2 Ürün özelliklerinin özeti

* CE/RED sertifikalı, ultra düşük güç tüketimli çip; pille çalıştırmayı kolaylaştırır.
* Açık alanda 3.5 km'ye kadar iletişim menzili sunar; 10.000 cihaza kadar yıldız ve mesh ağ yapılandırmalarını destekler.
* Güvenli ve güvenilir veri aktarımı için FHSS, TDMA ve AES-CCM+ şifreleme gibi gelişmiş teknolojileri kullanır.
* Paketlenmiş protokol yığını ve kullanımı kolay API ile düşük kodlu geliştirmeyi destekleyerek ürün geliştirme sürecini hızlandırır.
* OTA çoklu yayın teknolojisi, birden fazla cihazın yazılımını aynı anda güncellemeyi sağlar.
* Yüksek RF entegrasyonu harici anten kullanımına olanak tanır ve kurum içi geliştirme ihtiyacını azaltır.
* Düşük PCB katman sayısı üretim maliyetlerini azaltır.

![image-20250403173146917](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250403173146917.png)

### 1.3 Tipik uygulamalar

* Kablosuz sayaç okuma sistemi (su, gaz, ısı ve elektrik sayaçları vb.)
* Ev/villa, ofis, mağaza ve diğer KOBİ ortamları için kablosuz güvenlik sistemi
* Elektrikli araçlar ve şarj istasyonları
* Akıllı daire (kargo dolabı, akıllı kilit vb.)
* Endüstriyel otomasyon

### 1.4 Blok şeması

![image-20250417134721280](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250417134721280.png)

## 2. Ürün ayrıntıları

### 2.1 Bileşen yerleşimi, dış ölçüler ve ped tasarımı

![image-20250403173649440](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250403173649440.png)

![image-20250403173658100](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250403173658100.png)

### 2.2 İşaretleme özellikleri

![图片](https://dusunprj.oss-us-west-1.aliyuncs.com/%E5%9B%BE%E7%89%87.png)

| Kod | Bx | YY | MM | DD |
| --------------- | ----------------- | ---- | ----- | ---- |
| Açıklama | Üretim partisi | Yıl | Ay | Gün |
| Basılı kod | B1 | 24 | 06 | 27 |

İşaretleme hassasiyeti: 20 um~40 um

İşaretleme derinliği: ±50 um

### 2.3 Pin tanımları

![image-20250403173858342](https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/RBF-Chip/top_view.png)


| Pin numarası | Sembol | G/Ç türü | İşlev |
| ---------- | ------ | ------- | ------------------------------------------------------------ |
| 0          | GND    | P       | Çip ısıl pedi                                  |
| 1          | VCC    | P       | Çip güç kaynağı pinleri (tipik besleme gerilimi: 3.3 V) |
| 2          | GND    | P       | Çip güç referans toprağı                                  |
| 3          | PD3    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 4          | PD2    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 5          | GND    | P       | Çip güç referans toprağı                                  |
| 6          | GND    | P       | Çip güç referans toprağı                                  |
| 7          | PC0    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 8          | PC1    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 9          | PC2    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 10         | PC3    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 11         | PC4    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 12         | PC5    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 13         | PC6    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 14         | PC7    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 15         | RST    | I       | Çip donanım sıfırlama pini; varsayılan seviye yüksektir, düşük seviyeye çekildiğinde etkinleşir |
| 16         | PB0    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 17         | PB1    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 18         | GND    | P       | Çip güç referans toprağı                                  |
| 19         | ANT    | I/O     | RF gönderme/alma pini                             |
| 20         | PA0    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 21         | PA1    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 22         | PA2    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 23         | PA3    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 24         | PA4    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 25         | PA5    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 26         | PA6    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 27         | PA7    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |
| 28         | PA8    | I/O     | Genel G/Ç (yapılandırılabilir işlevler)                        |



​                                  

| **GPIO** | **Alternatif işlevler** |
| -------- | ------------------------------------------------- |
| PA00     | IADC0.VREFP                                       |
| PA01     | GPIO.SWCLK                                        |
| PA02     | GPIO.SWDIO                                        |
| PA03     | GPIO.SWV，GPIO.TDO，GPIO.TRACEDATA0，LESENSE.EN_0 |
| PA04     | GPIO.TDI，GPIO.TRACECLK，LESENSE.EN_1             |
| PA05     | GPIO.TRACEDATA1，GPIO.EM4WU0，LESENSE.EN_2        |
| PA06     | GPIO.TRACEDATA2                                   |
| PA07     | GPIO.TRACEDATA3                                   |
| PB00     | VDAC0.CH0_MAIN_OUT                                |
| PB01     | GPIO.EM4WU3，VDAC0.CH1_MAIN_OUT                   |
| GPIO | Alternatif işlevler |
| PC0      | GPIO.EM4WU6                                       |
| PC05     | GPIO.EM4WU7                                       |
| PC0      | GPIO.EM4WU8，GPIO.THMSW_EN                        |
| PD02     | GPIO.EM4WU9                                       |

### 2.4 Topoloji ve kullanım

![image-20250403174327658](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250403174327658.png)

## 3. Teknik özellikler

### 3.1 Teknik özellikler

| Model | RB4331                     | RB8681                      | RB9151                    |
| --------------------- | -------------------------- | --------------------------- | ------------------------- |
| Frekans bandı | 433.12MHz~435.12MHz        | 863 MHz ~ 870 MHz           | 902 MHz ~ 928 MHz         |
| Anten seçeneği | U.FL, RF pad               | U.FL, RF pad                | U.FL, RF pad              |
| RAM                   | 64 KB                      | 64 KB                       | 64 KB                     |
| Flash                 | 512 KB                     | 512 KB                      | 512 KB                    |
| RF veri hızı | 2 kbps ~ 100 kbps          | 2 kbps ~ 100 kbps           | 2 kbps ~ 100 kbps         |
| İletim menzili | Açık alanda 3,5 km’ye kadar   | Açık alanda 3,5 km’ye kadar    | Açık alanda 3,5 km’ye kadar  |
| İletim gücü | Max. 20dBm                 | Max. 20dBm                  | Max. 20dBm                |
| Alıcı hassasiyeti | -110.7 dBm  @50kbps(2GFSK) | -113.3 dBm @38.4kbps(2GFSK) | -96.9 dBm @2Mbps(2GFSK)   |
| Modülasyon | FSK  / DSSS                | FSK  / DSSS                 | FSK  / DSSS               |
| Dijital G/Ç | 21 kanallı dijital G/Ç          | 21 kanallı dijital G/Ç           | 21 kanallı dijital G/Ç         |
| Analog giriş | 21 kanallı analog giriş        | 21 kanallı analog giriş         | 21 kanallı analog giriş       |
| Ağ topolojisi | Yıldız                       | Yıldız                        | Yıldız                      |
| Şifreleme | AES-CCM+Rastgele Sayı Anahtarı  | AES-CCM+Rastgele Sayı Anahtarı   | AES-CCM+Rastgele Sayı Anahtarı |
| Görüntü aktarımı | Desteklenir                    | Desteklenir                     | Desteklenir                   |
| OTA                   | Desteklenir                    | Desteklenir                     | Desteklenir                   |
| Besleme gerilimi | 1.7 V ~ 3.8V               | 1.7 V ~ 3.8V                | 1.7 V ~ 3.8V              |
| İletim akımı | Max 76.8 mA(20dBm)         | Max 90.6 mA(20dBm)          | Max 92 mA(20dBm)          |
| Alım akımı | 6.7@ (2-GFSK, 100kbps)     | 6.3@ (2-GFSK, 38.4kbps)     | 8.5@ (2-GFSK, 2 Mbps)     |
| Uyku akımı | < 2 μA                     | < 2 μA                      | < 2 μA                    |
| Boyutlar | 10mm × 10mm  × 1.72mm      | 10mm × 10mm  × 1.72mm       | 10mm × 10mm  × 1.72mm     |
| Ağırlık | 1.8g                       | 1.8g                        | 1.8g                      |
| Çalışma sıcaklığı | -40 °C  ~ 85 °C            | -40 °C  ~ 85 °C             | -40 °C  ~ 85 °C           |
| Saklama sıcaklığı | -40℃ ~ 125℃                | -40℃ ~ 125℃                 | -40℃ ~ 125℃               |
| ETSI (Avrupa)         | CE/RED                     | CE/RED                      | CE/RED                    |
| RoHS                  | Uyumlu                  | Uyumlu                   | Uyumlu                 |

### 3.2 Mutlak maksimum değerler

| Parametre | Test koşulu | Min. | Maks. | Birim |
| ----------------------------------- | -------------- | ---- | ---- | ---- |
| Saklama sıcaklığı aralığı |                | -50  | +150 | °C   |
| Herhangi bir besleme pinindeki gerilim |                | -0.3 | 3.8  | V    |
| VDD güç hatlarına toplam akım | Source         | -    | 200  | mA   |
| VSS toprak hatlarından toplam akım | Sink           | -    | 200  | mA   |
| Her bir G/Ç pini için akım | Sink           | -    | 50   | mA   |
| Her bir G/Ç pini için akım | Source         | -    | 50   | mA   |
| Tüm G/Ç pinleri için toplam akım | Sink           | -    | 200  | mA   |
| Tüm G/Ç pinleri için toplam akım | Source         | -    | 200  | mA   |

### 3.3 Genel çalışma koşulları



| Parametre | Min. | Tipik | Maks. | Birim |
| ------------------------------------ | ---- | ---- | ---- | ---- |
| Çalışma ortamı sıcaklık aralığı | -40  | -    | +85  | °C   |
| VDD besleme gerilimi | 1.71 | 3.3  | 3.8  | V    |
| IOVDD çalışma besleme gerilimi | 1.71 | 3.3  | 3.8  | V    |



### 3.4 Güç tüketimi



| Parametre | Test koşulu                                      | Min  | Tipik  | Max  | Birim |
| -------------------------------- | --------------------------------------------------- | ---- | ---- | ---- | ---- |
| Alım modu | f = 915 MHz, 2-GFSK, 2 Mbps                         | -    | 8.5  | -    | mA   |
| Alım modu | f = 868 MHz, 2-GFSK, 38.4 kbps                      | -    | 6.3  | -    | mA   |
| Alım modu | f = 433 MHz, 2-GFSK, 100 kbps                       | -    | 6.7  | -    | mA   |
| İletim modu, EM1 | f = 915 MHz, CW, 20 dBm PA, +20 dBm çıkış gücü    | -    | 92   | -    | mA   |
| İletim modu, EM1 | f = 869.5 MHz, CW, 20 dBm PA, +20 dBm çıkış gücü | -    | 90.6 | -    | mA   |
| İletim modu, EM1 | f = 433 MHz, CW, 20 dBm PA, +20 dBm çıkış gücü    | -    | 76.8 | -    | mA   |
| EM2 veya EM3 modunda korunan RAM bankası |                                                     | -    | 0.1  | -    | µA   |



### 3.5 Saat kaynakları

RF kararlılığı için dahili yüksek frekanslı saat: 39 MHz kristal frekans toleransı.

| Parametreler | Test koşulu                        | Min  | Tipik  | Max  | Birim |
| ----------------------------- | -------------------------------------- | ---- | ---- | ---- | ---- |
| Kristal frekansı |                                        |      | 39   |      | MHz  |
| Eşdeğer seri direnç |                                        | -    | -    | 30   | Ω    |
| Yük kapasitansı |                                        |      | 12   |      | pF   |
| Paralel kapasitans |                                        | -    | -    | 3    | pF   |
| Frekans toleransı | At  25℃±3℃                             | -8   | -    | 8    |      |
| Frekans kararlılığı | Çalışma sıcaklığı aralığında (referans 25℃) | -10  | -    | 10   | ppm  |



BLE eşzamanlaması için dahili düşük frekanslı saat: 32.768 kHz kristal frekans toleransı.

| Parametreler | Test koşulu | Min  | Tipik       | Max  | Birim |
| ----------------------------- | --------------- | ---- | --------- | ---- | ---- |
| Kristal frekansı |                 |      | 32.768000 |      | KHz  |
| Eşdeğer seri direnç |                 | -    |           | 80   | KΩ   |
| Yük kapasitansı |                 |      | 12.5      |      | pF   |
| Paralel kapasitans |                 | -    | 1.15      | -    | pF   |
| Frekans toleransı | At  25℃±3℃      | -10  | -         | 10   |      |





## 4. Kalite güvence gereksinimleri

| Bilgi | Standart (Evet) / Özel (Hayır) |
| ----------------------- | ------------------------ |
| ESD testi | Yes                      |
| RF anten analizi | Yes                      |
| Çevresel test | Yes                      |
| Güvenilirlik testi | Yes                      |
| Sertifikalar | FCC,CE, RoHS             |



## 5. Sub-GHz RF alıcı-verici özellikleri

### 5.1 915 MHz bandı, +20 dBm RF özellikleri

Koşullar: 25ºC, VCC=3.3V, RF merkez frekansı 915 MHz.

| Parametre | Test koşulu                                               | Min  | Tipik    | Max  | Birim |
| -------------------------------- | ------------------------------------------------------------ | ---- | ------ | ---- | ---- |
| RF test frekans aralığı |                                                              | 902  | -      | 928  | MHz  |
| Maksimum TX gücü | PAVDD = 3.3V, 20 dBm cihazlar, +20 dBm empedans uyumu               | 17.7 | 20     | 21.4 | dBm  |
| Minimum etkin TX gücü |                                                              | -    | -20.6  | -    | dBm  |
| Kullanılabilir maksimum giriş seviyesi, %0.1 BER | İstenen referans — 2 Mbps 2GFSK sinyali                     | -    | -      | 10   | dBm  |
| **Hassasiyet** |                                                              |      |        |      |      |
|                                  | İstenen referans — 4.8 kbps OOK sinyali,  PER<20%           | -    | -113.1 | -    | dBm  |
|                                  | İstenen referans — 50 kbps 2FSK sinyali, Δf = ±  25 kHz, PER<10% | -    | -110.1 | -    | dBm  |
|                                  | İstenen referans — 50 kbps 2FSK sinyali, Δf = ±  25 kHz, PER | -    | -114.2 | -    | dBm  |
|                                  | İstenen referans — 150 kbps 2FSK sinyali, Δf =  ± 37.5 kHz, PER<10% | -    | -107.5 | -    | dBm  |
|                                  | İstenen referans — 2 Mbps 2GFSK sinyali, Δf = ±  500 kHz, BER<0.1% | -    | -96.9  | -    | dBm  |
|                                  | İstenen referans — 4.8 kbps O QPSK sinyali,  yayma faktörü=8, PER<1% | -    | -125.8 | -    | dBm  |
|                                  | İstenen referans — 250 kbps O QPSK DSSS  sinyali, PER<1%    | -    | -103.5 | -    | dBm  |
|                                  | İstenen referans — 120 kbps OOK sinyali⁸,  PER<20%          | -    | -102.6 | -    | dBm  |

### 5.2 868 MHz bandı, +20 dBm RF özellikleri

Koşullar: 25ºC, VCC=3.3V, RF merkez frekansı 868 MHz.

| Parametre | Test koşulu                                               | Min  | Tipik     | Max   | Birim |
| -------------------------------- | ------------------------------------------------------------ | ---- | ------- | ----- | ---- |
| RF test frekans aralığı |                                                              | 868  |         | 869.9 | MHz  |
| Maksimum TX gücü | PAVDD = 3.3V, 20 dBm cihazlar, +20 dBm empedans uyumu               | 18.4 | 20.3    | 21.5  | dBm  |
| Minimum etkin TX gücü |                                                              | -    | -20.4   | -     | dBm  |
| Kullanılabilir maksimum giriş seviyesi, %0.1 BER | İstenen referans — 500 kbps 2GMSK sinyali                   | -    | -       | 10    | dBm  |
| **Hassasiyet** |                                                              |      |         |       |      |
|                                  | İstenen referans — 2.4 kbps 2GFSK sinyali, Δf =  ± 1.2 kHz, BER<0.1% | -    | -125.3  | -     | dBm  |
|                                  | İstenen referans — 38.4 kbps 2GFSK sinyali, Δf  = ± 20 kHz, BER<0.1% | -    | -113.3  | -     | dBm  |
|                                  | İstenen referans — 50 kbps 2FSK sinyali, Δf = ±  12.5 kHz, PER<10% | -    | -111.5  | -     | dBm  |
|                                  | İstenen referans — 100 kbps 2FSK sinyali, Δf =  ± 25 kHz, PER<10% | -    | -109.2  | -     | dBm  |
|                                  | İstenen referans — 500 kbps 2GMSK sinyali, Δf =  ± 125 kHz1, BER<0.1% | -    | -103.2  | -     | dBm  |
|                                  | İstenen referans — 100 kbps O QPSK DSSS sinyali,  PER<1%    | -    | --110.9 | -     | dBm  |

### 5.3 433 MHz bandı, +20 dBm RF özellikleri

Koşullar: 25ºC, VCC=3.3V, RF merkez frekansı 433 MHz.

| Parametre | Test koşulu                                               | Min    | Tipik    | Max    | Birim |
| -------------------------------- | ------------------------------------------------------------ | ------ | ------ | ------ | ---- |
| RF test frekans aralığı |                                                              | 433.12 |        | 434.72 | MHz  |
| Maksimum TX gücü | PAVDD = 3.3V, 20 dBm cihazlar, +20 dBm empedans uyumu               | 17.6   | 19.8   | 21.1   | dBm  |
| Minimum etkin TX gücü |                                                              | -      | -20.3  | -      | dBm  |
| Kullanılabilir maksimum giriş seviyesi, %0.1 BER | İstenen referans — 100 kbps 2GFSK sinyali,  BER<0.1%l       | -      | -      | 10     | dBm  |
| **Hassasiyet** |                                                              |        |        |        |      |
|                                  | İstenen referans — 2.4 kbps 2GFSK sinyali, Δf =  ± 1.2 kHz, BER<0.1% | -      | -126.9 | -      | dBm  |
|                                  | İstenen referans — 4.8 kbps OOK sinyali,  PER<20%           | -      | -114.2 | -      | dBm  |
|                                  | İstenen referans — 100 kbps 2GFSK sinyali, Δf =  ± 50 kHz, BER<0.1% | -      | -110.7 | -      | dBm  |
|                                  | İstenen referans — 50 kbps 2GFSK sinyali, Δf =  ± 25 kHz, BER<0.1% | -      | -113.8 | -      | dBm  |
|                                  | İstenen referans — 50 kbps 4GFSK sinyali, Δfo =  ± 25 kHz, Δfi = ± 8.33 kHz, PER<1% | -      | -112.1 | -      | dBm  |
|                                  | İstenen referans — 460 MHz 4.8 kbps 2FSK  sinyali, Δf = ± 2.4 kHz, PER<10% | -      | -122.5 | -      | dBm  |



## 6. Donanım tasarımıyla ilgili hususlar

- 915/868/433 MHz RBF modellerinde RF eşleştirme devreleri entegredir; harici eşleştirme bileşenlerine gerek kalmaz ve kart alanından tasarruf edilir.
- RBF 915/868/433 MHz modellerinde 39 MHz ve 32.768 kHz kristal osilatörler gibi çevre bileşenleri entegredir.
- Çip metal muhafaza içine yerleştirilmemelidir. Metal muhafaza kullanılması gerekiyorsa anten dışarı çıkarılmalıdır.
- Bu çipi kullanan ürünlerde vida ve endüktör gibi metal bileşenler çipin RF anten bölümünden mümkün olduğunca uzak tutulmalıdır.
- Kablosuz performansın etkilenmemesi için çip anteninin üzerine başka bileşen yerleştirmeyin.
- Çip ana kartın kenarına veya köşesine mümkün olduğunca yakın yerleştirilmelidir. Anten bölümünün altındaki PCB alanı boşaltılmalı; bu mümkün değilse keep-out katmanıyla işaretlenmelidir. Antenin altında bakır kaplama veya hat bulunması RF performansını etkiler.
- Pin şemalarını, bağlı G/Ç bağlantılarını ve G/Ç moduyla durumunu kontrol edin.
- GND bağlantısı uygun şekilde topraklanmalıdır.
- Giriş güç kaynağında filtreleme için ferrit boncuk veya endüktör kullanılması önerilir.

## 7. Anten yerleşimi önerileri

RBF serisi çiplerde çip eşleştirmesi dahili olarak entegredir. Müşterilerin yalnızca harici antene uygun bir anten eşleştirme devresi tasarlaması gerekir.

RBF serisi çipler için anten tasarımında anten eşleştirme bileşenleri için yer ayrılması önerilir. Çiplerin 433/868/915 MHz frekanslarında yerleşik anten boyutu fazla büyük olacağından PCB anteni kullanılması önerilmez.

IPEX (harici anten) kullanıldığında RF çıkışında 50 Ohm eşleştirme gerekir. PCB üzerindeki RF çıkış alanında, RF iletimi sırasında oluşabilecek gereksiz kayıpları önlemek için topraklama via’ları kullanılması önerilir. RF bölümü parazit kaynaklarından 10 mm’den fazla uzakta tutulmalı ve bu alanın yerleşiminde elektrikli bileşenlerden kaçınılmalıdır.



![image-20250411132511745](https://dusunprj.oss-us-west-1.aliyuncs.com/image-20250411132511745.png)



## 8. Paket bilgileri

| Parametre | Değer |
| ---------------- | ------------- |
| Paketleme türü | Bant makara |
| Paketleme miktarı | Bant başına 100 adet |







