---
description: Kablosuz Verici, kablolu cihazlar ile kablosuz sistemler arasında sinyal dönüşümü sağlar. Kablolamanın mümkün olmadığı alanlar ve kablosuz özelliği bulunmayan eski alarm panelleri için çözüm sunar.
title: Kablosuz Verici
keywords:
- kablosuz verici
- kablolu kablosuz dönüştürücü
tags:
- label: "Kablosuz Verici teknik özellikleri"
  permalink: wireless-transmitter-spec
---
  
# Kablosuz Verici

<div style={{textAlign: 'center'}}>
<button onClick={() => window.print()} style={{ display: 'inline-block', backgroundColor: '#92D050', color: '#ffffff', padding: '10px 30px',cursor:'pointer', textDecoration: 'none', borderRadius: '4px' }}>Teknik Özellikleri İndir</button>
</div>
<br />

<center>
    Son güncelleme: 20 Haziran 2026.
</center>
<br />

Verici, üçüncü taraf kablolu cihazları Roombanker sistemine entegre etmek için kullanılan bir modüldür.<br /> Verici; NC / NO kontak tipine sahip dedektörleri, tuş takımlarını, panik butonlarını ve diğer cihazları Roombanker sistemine bağlamanızı sağlar. Verici, RBF protokolü üzerinden Hub'a bağlanır. Üçüncü taraf cihazdan sinyal aldığında bu mesajı Hub'a iletir; Hub da sonraki işlemi yürütür.<br /> Verici, üçüncü taraf cihaza 3.3 V / 30 mA güç çıkışı sağlayabilir.<br /> Verici, belirli bir işlevi gerçekleştirmek için üçüncü taraf cihaza NC / NO sinyali verebilir.<br />

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/transmitter/transmitter-front.png" width="350" />
</div>

## 1. Kablolu cihaz bağlantı terminalleri

### Kablolu cihaz bağlantı terminalleri

| Parametre | Açıklama |
| --- | --- |
| + - | Kablolu cihazı bağlamak için 3.3 V / 30 mA güç çıkışı. |
| PO+ PO- | Programlanabilir çıkış, açık kollektör; harici pull-up direnci gerekir. |
| ALARM | Kablolu cihazı bağlamak için girişler. |
| TAMP | Kablolu cihazın kurcalama kontağını bağlamak için girişler. |

### Çıkış kontağı durumları
- NO, NC<br />

### Üçüncü taraf cihazın kontak durumları
- NO, NC<br />

### Kurcalama kontağı durumları
- NO, NC<br />

### Kablo uzunluğu
- En fazla 130 m<br />

### Çalışma modları
- İki durumlu, Darbe<br />

### Olay türleri
| No. | Tür | Değer | Açıklama |
|---|---|---|---|
| 1 | Cihaz | İzinsiz giriş | Hareket, kapı/pencere açılması veya başka bir dedektörün etkinleşmesiyle alarmı tetikler. |
| 2 | Cihaz | Yangın | Yangın dedektörleri etkinleştiğinde alarm oluşturur. |
| 3 | Cihaz | Yardım alarmı | Yardım isteği düğmesine basıldığında alarmı tetikler. |
| 4 | Cihaz | Panik butonu | Panik butonuna basıldığında alarmı etkinleştirir. |
| 5 | Cihaz | Gaz alarmı | Gaz yoğunluğu sınırı aşıldığında alarm verir. |
| 6 | Cihaz | Su kaçağı | Su kaçağı dedektörleri alarmı tetikler. |
| 7 | Cihaz | Cam kırılması | Cam kırılma sensörü alarmı tetikler. |
| 8 | Cihaz | Titreşim | Titreşim sensörü etkinleştiğinde alarm verir. Bu olay türü yalnızca Darbe modunda kullanılabilir. |
| 9 | Cihaz | Özel | Kullanıcı tarafından yapılandırılan olay türü. Bu olay güvenlik şirketinin izleme istasyonuna iletilmez. |

<!--
|8  |Device    |Duress code (opening)     |Alarm upon entry of duress code.|
|8  |Device    |High temperature          |Trigger an alarm when the upper temperature limit is exceeded.|
|9  |Device    |Low temperature           |Activate an alarm when the lower temperature limit is breached.|
|10 |Device    |Masking                   |Alarm triggered when device masking is detected.|
-->

## 2. Özellikler
### Uzaktan ayar ve test
RB Link uygulaması üzerinden ayar ve test<br />

### Gelişmiş özellikler
- Cihaza güç verildiğinde eşleştirme
Cihaza güç verildiğinde yakındaki Hub ile otomatik olarak eşleşmeye başlar.<br />

- Beni Bul
Etkinleştirildiğinde cihaz yeşil renkte yanıp söner; böylece çok sayıda cihaz arasından bulunabilir.<br />

- Sinyal gücü algılama
Etkinleştirildiğinde cihaz, kurulum konumunda Hub ile kablosuz sinyal gücünü göstermek için yeşil/turuncu/kırmızı renkte yanıp söner.<br />

- Düşük pil bildirimi

### Göstergeler
- Alarm: Kırmızı renkte yanıp söner
- Beni Bul: Yeşil renkte yanıp söner
- Sinyal gücü:
> Yeşil yanıp sönme: Sinyal güçlüdür; cihazın buraya kurulması önerilir.<br />
> Turuncu yanıp sönme: Sinyal orta düzeydedir; cihaz buraya kurulabilir.<br />
> Kırmızı yanıp sönme: Sinyal zayıftır veya yoktur; cihaz buraya kurulmamalıdır.<br />

## 3. RBF kablosuz teknolojisi
### Kablosuz sinyal menzili
- Hub ile açık alanda en fazla 1.500 m
- Hub ile çift yönlü iletişim

### Frekans bantları
- 868 MHz sürümü: 863 ~ 870 MHz
- 915 MHz sürümü: 902 ~ 928 MHz
- Satış bölgesine göre değişir.

## 4. Elektriksel özellikler
### Güç kaynağı
- 3 x CR123A pil<br />

### Hesaplanan pil ömrü
- En fazla 5 yıl<br />

### Nominal çalışma gerilimi
- 3 V <br />

### Nominal gerilimde bekleme akımı
- 11 uA<br />

### Nominal gerilimde maksimum akım tüketimi
- 72 mA<br />

### Çalışma gerilimi
- 2.5 V ile 3.3 V arası<br />

### Güç çıkışı
- 3.3 V / 30 mA<br />

## 5. Genel
### Çalışma sıcaklığı
- -20 °C ile +65 °C arası (-4 °F ile 149 °F)<br />

### Çalışma nemi
- En fazla %90<br />

### Saklama sıcaklığı
- -20 °C ile 65 °C arası (-4 °F ile 149 °F)<br />

### Boyutlar
- 100 mm x 41 mm x 23 mm<br />

### Ağırlık
- 33 g (pil hariç)<br />

## 6. Uyumluluk
- Tüm Roombanker Ev Güvenlik Hub'ları ve RBF tekrarlayıcılarıyla çalışır.<br />

## 7. Kutu içeriği
| Ürün | Adet |
|---|---|
| Verici | x1 |
| Hızlı Başlangıç Kılavuzu | x1 |
| CR123A pil | x3 |
| PCB mesafe parçası | x4 |

## 8. Ek bilgiler
### Mevcut modeller
- RBAD-TR1-868
- RBAD-TR1-915

### Sertifikalar
- CE
- FCC
- RoHS

## Garanti
Satış tarihinden itibaren 24 ay içinde değiştirme ve onarım hizmeti sunulur. Piller garanti kapsamında değildir.<br />
