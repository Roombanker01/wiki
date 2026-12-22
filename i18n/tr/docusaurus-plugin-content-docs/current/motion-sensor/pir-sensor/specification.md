---
description: Roombanker PIR sensörleri, algılama alanındaki insan varlığının neden olduğu kızılötesi (IR) değişimleri ölçerek hareketi algılar.
title: PIR Sensörü
keywords:
- PIR sensörü
- pasif kızılötesi hareket dedektörü
- pasif kızılötesi hareket sensörü
tags:
- label: "PIR sensörü teknik özellikleri"
  permalink: pir-sensor-spec
---

# PIR Sensörü

<div style={{textAlign: 'center'}}>
<button onClick={() => window.print()} style={{ display: 'inline-block', backgroundColor: '#92D050', color: '#ffffff', padding: '10px 30px',cursor:'pointer', textDecoration: 'none', borderRadius: '4px' }}>Teknik Özellikleri İndir</button>
</div>
<br />

<center>
    Son güncelleme: 5 Ocak 2024.
</center>

<br />

PIR sensörü, algılama alanındaki insan varlığının neden olduğu kızılötesi (IR) değişimleri algılayarak hareketi tespit eder.

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/PIR.png" width="150" />
</div>

------

## 1. Algılama performansı

### Algılama yöntemi

* Pasif kızılötesi sensör

### Hareket algılama mesafesi

* En fazla **12 m**

### Algılama açısı

* Yatay: **110°**

> *Önerilen montaj yüksekliği: 1,8 m ile 2,4 m.*

------

## 2. Özellikler

### Evcil hayvan bağışıklığı

* ≤ 10 kg

### Beyaz ışık filtresi

* 2000 lux

### Kurcalama koruması

* Arka yüz

### Uzaktan ayar ve test

* RB Link uygulaması üzerinden ayar ve test

### Gelişmiş özellikler

* Güç verildiğinde kayıt  
  > *Sensöre güç verildiğinde yakındaki hub ile otomatik olarak eşleşmeye başlar.*
* Beni Bul  
  > *Etkinleştirildiğinde sensör yeşil renkte yanıp söner; böylece çok sayıda cihaz arasından bulunabilir.*
* Sinyal Gücü algılama  
  > *Etkinleştirildiğinde sensör, kurulum konumunda hub ile kablosuz sinyal gücünü göstermek için yeşil/turuncu/kırmızı yanıp söner.*
* Düşük pil bildirimi

### Gösterge

* Alarm: Kırmızı gösterge yanıp söner
* Beni Bul: Yeşil gösterge yanıp söner
* Sinyal gücü: Yeşil / Turuncu / Kırmızı yanıp sönme
  * Yeşil yanıp sönme: Sinyal güçlüdür; cihazın buraya kurulması önerilir.
  * Turuncu yanıp sönme: Sinyal orta düzeydedir; cihaz buraya kurulabilir.
  * Kırmızı yanıp sönme: Sinyal zayıftır veya yoktur; cihaz buraya kurulmamalıdır.

------

## 3. RBF kablosuz teknolojisi

### Kablosuz sinyal menzili

* Hub ile açık alanda **3100 m'ye** kadar
* Hub ile çift yönlü iletişim

### Frekans bantları

* **RBSS-PS1-868**: 863 ~ 870 MHz
* **RBSS-PS1-915**: 902 ~ 928 MHz  
  > *Satış bölgesine bağlıdır.*

### Kablosuz sinyal modülasyonu

* FSK / DSSS

### Şifreli iletişim

* Aktarılan tüm veriler rastgele anahtarlı AES-CCM şifrelemesiyle korunur.

### Frekans atlamalı yayılma spektrumu (FHSS)

* Radyo parazitini ve sinyalin dinlenmesini önlemeye yardımcı olur.

### Zaman bölmeli çoklu erişim (TDMA)

* Saat eşitleme teknolojisi, zamanı farklı RBF kablosuz cihazlar için ayrı bölümlere ayırır. Böylece tüm cihazlar hub ile sırayla iletişim kurar.

------

## 4. Elektriksel özellikler

### Güç kaynağı

* 1 × CR123A pil
* Bekleme modunda 5 yıla kadar

------

## 5. Genel

### Çalışma sıcaklığı

* -10 °C ile +55 °C (14 °F ile 131 °F)

### Çalışma nemi

* %10 ile %90 arasında

### Saklama sıcaklığı

* -20 °C ile 60 °C (-4 °F ile 140 °F)

### Boyutlar (G x Y x D)

* 114,7 mm × 61,2 mm × 43,8 mm

### Ağırlık

* 102 g

------

## 6. Uyumluluk

* Tüm Roombanker [Ev Güvenlik Hub modelleri](https://www.roombanker.com/products/smart-hub/) ve RBF tekrarlayıcılarla çalışır.

------

## 7. Kutu içeriği

| Ürün | Adet |
| --- | --- |
| PIR Sensörü | × 1 |
| Duvar montaj braketi | × 1 |
| 3M yapışkan | × 1 |
| Hızlı başlangıç kılavuzu | × 1 |

------

## 8. Ek bilgiler

### Mevcut modeller

* RBSS-PS1-868
* RBSS-PS1-915

### Sertifikalar

* CE
* FCC
* ROHS
* EN 50131-2-2: 2021
* EN 50131-1: 2006+A1: 2009+A2: 2017+A3: 2020

### Güvenlik derecesi

* Güvenlik derecesi 2

### Kullanım kılavuzu

- [Roombanker Kullanım Kılavuzu](/tr/user-manual)

### Garanti

* Satış tarihinden itibaren 24 ay içinde değişim ve onarım hizmeti sunulur. Piller garanti kapsamında değildir.
