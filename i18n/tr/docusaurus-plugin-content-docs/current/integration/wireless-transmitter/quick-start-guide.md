# Kablosuz Verici

## 1. Görünüm

![MC-6](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-177-ae6ba1251e56.png)

## 2. Kutu içeriği
![MC-6](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-178-ac7721d58ccc.png)

## 3. Cihazı ekleme

1. Ev Güvenlik Hub'ına dokunun, ardından “+” simgesine ve “Çevre Birimi Ekle” seçeneğine dokunun.<br />
2. Cihaza güç vermek için üç pil takın. Yeşil gösterge yanıp söner ve cihaz uygulamada görünür.<br />
> Not: Cihaz uygulamada görünmezse ve yeşil gösterge yanmıyorsa kayıt düğmesini 5 saniye basılı tutup yeniden deneyin.<br />
3. Bir oda atayın ve ekleme işlemini tamamlamak için “Tamam” seçeneğine dokunun.<br />
![MC-6](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-179-5ddfd67c174e.png)

## 4. Test talimatları

- **Sinyal Gücü Testi** <br />
Sinyal gücünü kontrol etmek için “Ayarlar → Sinyal Gücü Testi” seçeneğine dokunun.<br />
![MC-6](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-180-c5b5dfc8d667.png)

- **Beni Bul** <br />
Kontrol etmek için “Ayarlar → Beni Bul” seçeneğine dokunun.<br />
30 saniyelik zaman aşımı sona erene kadar cihaz göstergesi yeşil yanıp söner (1 saniye açık / 1 saniye kapalı).<br />

## 5. Çalışma prensibi

Kablosuz Verici, üçüncü taraf kablolu cihazları Roombanker sistemine entegre eden bir modüldür. NC/NO kontak tipine sahip dedektörleri, Tuş Takımını, Panik Butonunu veya diğer cihazları Roombanker'a bağlamanızı sağlar. Verici, üçüncü taraf cihaza NC/NO sinyali verebilir.<br />

## 6. Temel çalışma

### 6.1. Kablolu cihaz bağlantı terminalleri

| Parametre | Değer |
| --- | --- |
| **+ –** | Kablolu cihazı bağlamak için 3,3 V / 30 mA güç çıkışı. |
| **PO+ PO-** | Programlanabilir açık kollektör çıkışı; harici pull-up direnci gerekir. |
| **ALARM** | Kablolu cihaz bağlantısı için girişler. |
| **TAMP** | Kablolu cihazın kurcalama kontağını bağlamak için girişler. |

### 6.2. Cihaz yapılandırması

| Parametre | Değer |
| --- | --- |
| **Harici Dedektör Tipi** | **Çift kararlı (Bistable)**, **Darbe (Pulse)** |
| **Güç çıkışı** | 1. **Her zaman etkin** (çıkışı her koşulda açık tutar)<br />2. **Sistem devreden çıkarıldığında devre dışı** (sistem devreden çıkarılmışken güç çıkışını keser)<br />3. **Her zaman devre dışı** (çıkışı her koşulda keser) |
| **Harici cihaz modu** | 1. **Normalde kapalı: NC** (Normal durumda kapalı sinyal girişi; aksi durumda alarm tetiklenir.)<br />2. **Normalde açık: NO** (Normal durumda açık sinyal girişi; aksi durumda alarm tetiklenir. Varsayılan moddur.) |
| **Alarm sinyali çıkışı** | 1. **Normalde kapalı: NC** (Normal durumda düşük seviye çıkış verir. Alarmda x saniye boyunca yüksek seviye çıkış verir. Varsayılan moddur.)<br />2. **Normalde açık: NO** (Normal durumda yüksek seviye çıkış verir. Alarmda x saniye boyunca düşük seviye çıkış verir.)<br />3. **DEVRE DIŞI** (Bu işlevi kapatır, sinyal çıkışı vermez.)<br />Not: **x değeri** 0 ise çıkış sürekli verilir; 1–255 saniye ise çıkış süresini belirtir. |
| **Kurcalama ayarları** | 1. **Normalde kapalı: NC** (Normal durumda kapalı sinyal girişi; aksi durumda alarm tetiklenir. Varsayılan moddur.)<br />2. **Normalde açık: NO** (Normal durumda açık sinyal girişi; aksi durumda alarm tetiklenir.)<br />3. **DEVRE DIŞI** (Bu işlevi kapatır ve sinyal girişini algılamaz.) |

### 6.3. Olay türleri

| No. | Tür | Değer | Açıklama |
| --- | --- | --- | --- |
| 1 | Cihaz | İzinsiz giriş | Hareket, kapı/pencere açılması veya başka bir dedektörün etkinleşmesi durumunda alarm tetikler. |
| 2 | Cihaz | Yangın | Yangın dedektörleri etkinleştiğinde alarm verir. |
| 3 | Cihaz | Yardım alarmı | Yardım çağrı düğmesine basıldığında alarm tetikler. |
| 4 | Cihaz | Panik butonu | Panik butonuna basıldığında alarmı etkinleştirir. |
| 5 | Cihaz | Gaz alarmı | Gaz yoğunluğu sınırı aşıldığında alarm verir. |
| 6 | Cihaz | Su kaçağı | Su kaçağı dedektörleri tetiklendiğinde alarm verir. |
| 7 | Cihaz | Cam kırılması | Cam kırılma sensörü tetiklendiğinde alarm verir. |
| 8 | Cihaz | Titreşim | Titreşim sensörü etkinleştiğinde alarm verir. Bu olay türü yalnızca Pulse modunda kullanılabilir. |
| 9 | Cihaz | Özel | Kullanıcı tarafından yapılandırılabilir olay türü. Bu olay, güvenlik şirketinin izleme merkezine iletilmez. |

## 7. Cihaz teknik özellikleri
| Parametre | Değer |
| --- | --- |
| Model | RBAD-TR1-868 \ RBAD-TR1-915 |
| Gelişmiş özellikler | Sinyal Gücü algılama, Beni Bul |
| İletim teknolojisi | RBF kablosuz iletimi |
| İletim frekansı | 868 / 915 MHz |
| Kablo uzunluğu | 130 m |
| Kablosuz sinyal menzili | Hub ile açık alanda 1500 m'ye kadar |
| LED gösterge | 1 |
| Cihaz sertifikaları | FCC/CE/RoHS |
| Çalışma sıcaklığı | -20 °C ile +65 °C (-4 °F ile 149 °F) |
| Çalışma nemi | %90'a kadar |
| Saklama sıcaklığı | -20 °C ile 65 °C (-4 °F ile 149 °F) |
| Maksimum çalışma akımı | 72 mA |
| Bekleme akımı | 11 µA |
| Boyutlar (G x Y x D) | 100 mm x 41 mm x 23 mm |
| Ağırlık | 33 g (pil hariç) |
| Güç kaynağı | 3 x CR123A pil |
| Kullanıcı tarafından değiştirilebilen parçalar | Harici güç kaynağı: 3 x CR123A pil |
| Kullanım alanı | İç mekan |
