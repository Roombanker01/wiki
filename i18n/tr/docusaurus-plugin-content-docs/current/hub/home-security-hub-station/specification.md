# Ev Güvenlik Hub (R2 PRO)

<div style={{textAlign: 'center'}}>
<button onClick={() => window.print()} style={{ display: 'inline-block', backgroundColor: '#92D050', color: '#ffffff', padding: '10px 30px',cursor:'pointer', textDecoration: 'none', borderRadius: '4px' }}>Teknik Özellikleri İndir</button>
</div>

<br />

<center>
Son güncelleme: 8 Ocak 2024.
</center>

<br />

Akıllı Hub, çeşitli sensörleri ve çevre birimlerini bağlamanızı sağlayan Roombanker güvenlik ve otomasyon sisteminin güçlü kontrol merkezidir.

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/1-%E9%80%8F%E8%A7%86%E5%9B%BE-6.png" width="300" />
</div>

> Not: Harici antenler ayrıca satın alınmalıdır.

------

## 1. Kapasite

### Kablosuz çevre birimleri (RBF dahil)

* En fazla **128** çevre birimini destekler (RBF ve BLE cihazları).
  *Bunların içinde en fazla 8 alarm Tuş Takımı, 12 siren ve 32 Anahtarlık Kumandası bulunabilir.*

### Kullanıcılar

* En fazla 69 kullanıcı

  | Kullanıcı türü | Adet |
  | --- | --- |
  | Süper Yönetici | × 1 |
  | Yönetici | × 4 |
  | Uygulama kullanıcısı | × 32 |
  | Yerel kullanıcı | × 32 |

### Otomasyon sahneleri

* En fazla **64** özel sahne  
  *Alarm tepkileri / zamanlanmış işlemler / güvenlik modu değişikliklerine verilen tepkiler / sıcaklık değişikliklerine verilen tepkiler / nem değişikliklerine verilen tepkiler / düğmeye basıldığında verilen tepkiler*

### Odalar

* En fazla **64** oda

------

## 2. Kablosuz iletişim

### RBF iletişim teknolojisi

Bilgi aktarımı için geliştirilmiş, özel kablosuz iletişim teknolojisidir.

Temel özellikler:
* Çok uzun iletişim menzili (açık alanda 3,5 km'ye kadar).
* Çift yönlü iletişim.
* Rastgele anahtar kullanan AES-CCM şifreleme.
* Kablosuz OTA güncellemesi.
* Anlık bildirimler.
* RB Link uygulaması üzerinden uzaktan kontrol.

### Frekans bantları
* **868 MHz sürümü**: 863 ~ 870 MHz
* **915 MHz sürümü**: 902 ~ 928 MHz  
  *Satış bölgesine bağlıdır.*

### Kablosuz sinyal modülasyonu
* FSK / DSSS

### Kablosuz sinyal menzili
* Açık alanda **3500 m'ye** kadar.  
  Hub ile bağlı cihazlar arasındaki mesafedir.  
  *Maksimum menzil bağlı cihaza göre değişir.*

### Şifreli iletişim
Aktarılan tüm veriler rastgele anahtarlı AES-CCM şifrelemesiyle korunur.

### Frekans atlamalı yayılma spektrumu (FHSS)
* Radyo parazitini ve sinyalin dinlenmesini önlemeye yardımcı olmak için 50'ye kadar kanal kullanılabilir.

### Zaman bölmeli çoklu erişim (TDMA)
* Saat eşitleme teknolojisi, zamanı farklı RBF kablosuz cihazlar için ayrı bölümlere ayırır. Böylece tüm cihazlar hub ile sırayla iletişim kurar.

------

## 3. İnternet bağlantısı

### Ethernet
* 1 × RJ45 Ethernet konektörü: 10/100 Mbps.

### Hücresel bağlantı
* 1 × standart SIM yuvası
* Hücresel bant (LTE Cat1)

  | Bölge | LTE-FDD bandı | LTE-TDD bandı | GSM bandı |
  | --- | --- | --- | --- |
  | EMEA / Asya / Avustralya / Yeni Zelanda | B1/ 3/ 5/ 7/ 8/ 20 | - | B2/ 3/ 5/ 8 |
  | ABD | B2/B4/B5/B12/B13/B14/B66/B71 | - | |
  | Latin Amerika | B2/ 3/ 4/ 5/ 7/ 8/ 28/ 66 | - | B2/ 3/ 5/ 8 |
  | Çin | B1/ 3/ 5/ 8 | B34/ 38/ 39/ 40/ 41 | B3/ 8 |

> Not:
>
> *Sipariş vermeden önce doğru LTE bölgesini seçin.*
>
> *Dahili anten sinyalinin zayıf veya hiç olmadığı yerlerde harici anten kullanılabilir (isteğe bağlı).* 

### Wi-Fi
* 2,4 GHz, 802.11 b/g/n

### İletişim kanallarının öncelik sırası
1. Ethernet
2. Wi-Fi
3. Hücresel bağlantı

   *Ethernet, Wi-Fi ve SIM bağlantısı arasında yedekli geçiş yapılır.*

------

## 4. Bildirimler

### Desteklenen bildirim türleri
* Uygulama anlık bildirimi / SMS / telefon araması

------

## 5. Güç kaynağı

### Harici adaptör
* Type-C, DC 5 V, 2 A

### Yedek pil
* Dahili yedek pil: 1 × 18650 lityum pil, 2500 mAh  
  *8 saate kadar yedek çalışma süresi*

------

## 6. Sabotaja karşı koruma

### Kurcalama alarmı
Sistem, cihazın yüzeyden veya montaj plakasından sökülmeye çalışıldığına ilişkin bildirim alır.

### Karıştırma önleme
Karıştırma girişimi olduğunda veya hub cihazlarla bağlantısını kaybettiğinde kullanıcılara bildirim gönderilir.

------

## 7. Genel

### Boyutlar
* 150 mm × 150 mm × 37 mm

### Ağırlık
* 315 g

### Çalışma sıcaklığı aralığı
* -10 °C ile +45 °C

------

## 8. Kutu içeriği

| Ürün | Adet |
| --- | --- |
| Montaj plakalı Ev Güvenlik Hub | × 1 |
| Type-C kablolu güç adaptörü (1 m) | × 1 |
| Ethernet kablosu (1 m) | × 1 |
| Vida paketi | × 1 |
| Hızlı başlangıç kılavuzu | × 1 |
| SIM kart tepsisi | × 1 |
| Tornavida | × 1 |

------

## 9. Ek bilgiler

### Mevcut modeller

| Hub | Model adı | RBF | Ethernet | Wi-Fi | LTE |
| :---: | :---: | :---: | :---: | :---: | :---: |
| R2 PRO | RBGW-202-868/A | √ | √ | √ | √ |
| R2 PRO | RBGW-202-915/A | √ | √ | √ | √ |

> Not: R2 PRO LTE için LTE bölgesi seçilmelidir.
>
> * Bölge 1: EMEA / Asya / Avustralya / Yeni Zelanda
> * Bölge 2: ABD
> * Bölge 3: Latin Amerika
> * Bölge 4: Çin

### Sertifikalar
* CE
* FCC
* ROHS
* EN 18031-1
* EN 50131-3 : 2009
* EN 50131-1 : 2006 + A1 : 2009 + A2 : 2017 + A3 : 2020
* EN 50131-6 : 2017 + A1 : 2021
* EN 50131-10 : 2014, EN 50136-2 : 2013 + A1 : 2023 ile birlikte

### Güvenlik sınıfı
* Güvenlik sınıfı 2

### Kullanım kılavuzu
* [Roombanker Kullanım Kılavuzu](/tr/user-manual)

### Garanti
* Satış tarihinden itibaren 24 ay içinde değişim ve onarım. Piller garanti kapsamına girmez.
