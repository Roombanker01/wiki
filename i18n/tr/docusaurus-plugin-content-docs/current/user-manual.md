---
description: Roombanker güvenlik alarmı ve ev otomasyon sistemi için cihaz kurulumu, kayıt, yapılandırma, kullanım ve RB Link uygulaması kılavuzu.
title: Roombanker Güvenlik Alarmı ve Ev Otomasyon Sistemi Kullanım Kılavuzu
keywords:
- Güvenlik Alarmı ve Ev Otomasyon Sistemi Kullanım Kılavuzu
tags:
- label: "Kullanım Kılavuzu"
  permalink: user-manual

---


# Roombanker Kullanım Kılavuzu



<div style={{textAlign: 'center'}}>
<button onClick={() => window.print()} style={{ display: 'inline-block', backgroundColor: '#92D050', color: '#ffffff', padding: '10px 40px',cursor:'pointer', textDecoration: 'none', borderRadius: '1px' }}>Kullanım Kılavuzunu İndir</button>
</div>

<br />

<center>
    Son güncelleme — 13 Ağustos 2024.
</center>


<br />
<br />

**Sürüm geçmişi**

| Sürüm | Tarih | Güncelleme açıklaması |
| ----- | ---------- | ------------------------------------------------------------ |
| 1.3.5 | 2026-11-16 | **Yeni işlevler:** Wi-Fi, Ethernet ve Hücresel Ağ için ayrı anahtarlar; Önce Hücresel Ağ seçeneği; Kapı ve Pencere Sensörü ile iç/dış PIR Sensörleri için alarm LED göstergesi eklendi. ARC alarm olay kodları iyileştirildi. |
| 1.3.4 | 2026-10-14 | **Yeni işlevler:** Kablosuz Tekrarlayıcı ve Kapı ve Pencere Sensörü G2 desteği; Maltaca, Slovence, Arnavutça, Karadağca, İbranice ve Letonca; hücresel ağ APN ayarları; panik butonu alarmını iptal etme seçeneği; uygulama rozeti iyileştirmeleri; SIM ve tuş takımı kullanıcıları için ARC kodları eklendi. |
| 1.3.3 | 2026-09-11 | IP kamera bağlantı yönetimi iyileştirildi. |
| 1.3.2 | 2026-07-30 | İç ve dış mekan IP kameralarının Hub ile bağlantısı desteklendi. |
| 1.3.1 | 2026-06-30 | **Yeni işlevler**<br />1. Verici eklendi.<br />2. Uygulama ana sayfasına cihaz arama eklendi.<br />3. Hub, AirSnitch saldırılarına karşı koruma sağlar.<br />4. Anahtarlık Kumandasının özel düğmelerine sessiz acil alarm eklendi.<br />5. Rusça desteği eklendi.<br />**İyileştirmeler**<br />1. Alarm sırasında kurma işlemi iyileştirildi.<br />2. Kamera mesajlarının görünümü iyileştirildi. |
| 1.3.0 | 2026-03-31 | **Yeni işlevler**<br />1. Malayca, Endonezce, Vietnamca, Tayca, Filipince, Latince ve Boşnakça desteği eklendi.<br />2. Sistem ayarlarına ağ geçidi paneli yapılandırması eklendi (varsayılan olarak daraltılmış).<br />3. İç ve dış mekan sirenlerine sabotaj anahtarı ayarları eklendi.<br />4. Daha anlaşılır olması için Manyetik Kapı Sensörünün adı Kapı ve Pencere Sensörü olarak değiştirildi.<br />5. Sonraki girişleri kolaylaştırmak için oturum kapatıldığında kullanıcı adı kaydedilir.<br />**İyileştirmeler**<br />1. Hub mesaj filtreleme iyileştirildi. Varsayılan olarak tüm Hub mesajları gösterilir.<br />2. Hub güncellemesi ve açılışı hızlandırıldı.<br />3. Arapça sayfa düzeni iyileştirildi. |
| 1.2.2 | 2026-01-26 | **Yeni işlevler**<br />1. Sıcaklık ve Nem Sensörüne geçmiş veri kaydı eklendi.<br />2. Birden fazla özel kurma modu aynı anda kurulabilir.<br />3. Yerel hesaplarda uzaktan kumandalar için oda ayarı yapılabilir.<br />4. Kurma sırasında anormal durumdaki cihazlar için uyarı eklendi.<br />5. Arapça desteği eklendi.<br />**İyileştirmeler**<br />1. Uygulamada QR kodu tarama doğruluğu artırıldı.<br />2. Oda arayüzü iyileştirildi. |
| 1.2.1 | 2025-09-25 | **Yeni işlevler**<br />1. Dış Mekan PIR Sensörü eklendi.<br />2. Duvar Anahtarına darbe modu eklendi.<br />3. ARC’ye periyodik rapor testi eklendi.<br />4. İç Mekan IP Kamera gürültü algılama ve olağan dışı ses taraması dâhil ses alarmlarını destekler.<br />5. İç Mekan IP Kameraya zamanlanmış devriye eklendi.<br />**İyileştirmeler**<br />1. Bildirim gönderme mantığı iyileştirildi.<br />2. Yunanca arayüz iyileştirildi. |
| 1.2.0 | 2025-07-23 | **Yeni işlevler**<br />1. Dış ve iç mekan kameraları eklendi.<br />2. Romence, Makedonca, Hırvatça, Yunanca ve Felemenkçe desteği eklendi.<br />3. Süper Yönetici kendi yetkilerini diğer kullanıcılara devredebilir.<br />4. Önemli alarm mesajlarını hatırlatma ayarları eklendi.<br />**İyileştirmeler**<br />1. Özel kurma ve sahneler için kullanıcılar kendi yerel fotoğraflarını yükleyebilir.<br />2. Kurma ve devreden çıkarma mesajları iyileştirildi.<br />3. Kullanıcı deneyimi iyileştirildi. |
| 1.1.3 | 2024-03-06 | **İyileştirmeler**<br />1. Dış Mekan Sireni durum ışığı ayarı eklendi.<br />2. PIR Sensörü hassasiyet ayarı eklendi.<br />3. Kullanıcı deneyimi iyileştirildi. |
| 1.1.2 | 2025-01-20 | **Yeni işlevler**<br />1. Dışarıda kurma için sensör bazında bağımsız gecikme ayarı eklendi.<br />2. Harici LTE anteni anahtarı eklendi.<br />3. Uygulama acil alarmı eklendi.<br />4. Çevre birimi yazılım güncellemesi eklendi.<br />**İyileştirmeler**<br />1. Hata giderildi. |
| 1.1.1 | 2024-09-27 | **Yeni işlevler**<br />1. Türkçe desteği eklendi.<br />**İyileştirmeler**<br />1. Hata giderildi. |
| 1.1.0 | 2024-08-13 | **Yeni işlevler**<br />1. DC 09 protokolüyle alarm bildirimi eklendi.<br />2. Röle darbe kontrol modu eklendi.<br />3. Wi-Fi ağı değiştirme özelliği eklendi.<br />4. Hub IP adresi görüntülenebilir.<br />5. Cihazın temel bilgiler sayfasına donanım sürümü eklendi.<br />6. Hub arıza durumu ve arıza listesi görüntülenebilir.<br />7. Dış Mekan Sirenine çalışma durum ışığı eklendi.<br />8. RBF Duman Dedektörü eklendi.<br />9. Tuş Takımı kilidini açma özelliği eklendi.<br />10. Çevre birimlerini toplu eklemek için video kılavuzu eklendi.<br />**İyileştirmeler**<br />1. Çevrimdışı cihazların çevrimiçi görünmesi sorunu giderildi.<br />2. Sabotaj, izinsiz giriş, su kaçağı, acil durum, duman, yangın ve tıbbi alarmları ayırt etmek için çevre birimi alarm simgeleri iyileştirildi. |
| 1.0.2 | 2024-05-14 | **Yeni işlevler**<br />1. Yaz saati uygulaması eklendi.<br />2. SIM kart PIN kilidini açma işlevi eklendi.<br />3. Sıcaklık ve Nem Sensöründe Fahrenheit ve Celsius arasında geçiş yapılabilir.<br />4. Almanca desteği eklendi.<br />**İyileştirmeler**<br />1. PIR Sensörü ve siren işlevleri iyileştirildi.<br />2. Hata giderildi. |
| 1.0.1 | 2024-03-18 | Hatalar giderildi. |
| 1.0 | 2024-01-24 | İlk sürüm yayımlandı. |





## Genel bakış

### Kılavuzun amacı

Bu kılavuzun üç temel amacı vardır:

● Roombanker Güvenlik Ürün Sisteminin özelliklerini ve teknik özelliklerini tanıtmak

● Cihazların [RB Link uygulamasında](https://www.roombanker.com/software/rblink/) nasıl kaydedileceğini, yapılandırılacağını ve kullanılacağını açıklamak

● Sistemin kurulumunu ve işlev testlerinin nasıl yapılacağını açıklamak



### Kılavuzun kapsamı

Bu kılavuzdaki işlevler aşağıdaki tabloda listelenen ürünlere ve sürümlere dayanır. Cihazlar güncel değilse bazı işlevler kullanılamayabilir. Sürümü kontrol edin ve gerekirse uygulama üzerinden güncelleyin.

**Cihaz adı ve mevcut en son sürüm**

|         **Cihaz**          | **Sürüm** |                             Teknik özellikler                             |                             QSG                              |          **Cihaz**          | **Sürüm** |                             Teknik özellikler                             |                             QSG                              |
| :-------------------------: | :---------: | :----------------------------------------------------------: | :----------------------------------------------------------: | :--------------------------: | :---------: | :----------------------------------------------------------: | :----------------------------------------------------------: |
|  Ev Güvenlik Hub (R2)  |   v1.0.0    | [Görüntüle](/tr/hub/home-security-hub-pico/specification) | [Görüntüle](/tr/hub/home-security-hub-pico/quick-start-guide) |          PIR Sensörü          |   v1.0.0    | [Görüntüle](/tr/motion-sensor/pir-sensor/specification) | [Görüntüle](/tr/motion-sensor/pir-sensor/quick-start-guide) |
| Ev Güvenlik Hub (R2 PRO) |   v1.0.0    | [Görüntüle](/tr/hub/home-security-hub-station/specification) | [Görüntüle](/tr/hub/home-security-hub-station/quick-start-guide) |         Panik Butonu         |   v1.0.0    | [Görüntüle](/tr/panic-button/panic-button/specification) | [Görüntüle](/tr/panic-button/panic-button/quick-start-guide) |
|           Tuş Takımı            |   v1.0.0    | [Görüntüle](/tr/control-device/keypad/specification) | [Görüntüle](/tr/control-device/keypad/quick-start-guide) |     Kapı ve Pencere Sensörü     |   v1.0.0    | [Görüntüle](/tr/door-sensor/door-magnetic-sensor/specification) | [Görüntüle](/tr/door-sensor/door-magnetic-sensor/quick-start-guide) |
|            Akıllı Röle            |   v1.0.0    | [Görüntüle](/tr/automation-device/relay/specification) | [Görüntüle](/tr/automation-device/relay/quick-start-guide) |     Su Kaçağı Dedektörü      |   v1.0.0    | [Görüntüle](/tr/environmental-monitoring-sensor/water-leak-detector/specification) | [Görüntüle](/tr/environmental-monitoring-sensor/water-leak-detector/quick-start-guide) |
|         Duvar Anahtarı         |   v1.0.0    | [Görüntüle](/tr/automation-device/wall-switch/specification) | [Görüntüle](/tr/automation-device/wall-switch/quick-start-guide) | Sıcaklık ve Nem Sensörü |   v1.0.0    | [Görüntüle](/tr/environmental-monitoring-sensor/temperature-humidity-monitor/specification) | [Görüntüle](/tr/environmental-monitoring-sensor/temperature-humidity-monitor/quick-start-guide) |
|        İç Mekan Sireni         |   v1.0.0    | [Görüntüle](/tr/alarm-siren/indoor-siren/specification) | [Görüntüle](/tr/alarm-siren/indoor-siren/quick-start-guide) |        Duman Dedektörü        |   v1.0.0    | [Görüntüle](/tr/environmental-monitoring-sensor/smoke-sensor/specification) | [Görüntüle](/tr/environmental-monitoring-sensor/smoke-sensor/quick-start-guide) |
|        Dış Mekan Sireni        |   v1.0.0    | [Görüntüle](/tr/alarm-siren/outdoor-siren/specification) | [Görüntüle](/tr/alarm-siren/outdoor-siren/quick-start-guide) |        RB Link (Uygulama)         |   v1.0.0    |                              /                               |                              /                               |
|           Anahtarlık Kumandası            |   v0.0.8    | [Görüntüle](/tr/control-device/keyfob/specification) | [Görüntüle](/tr/control-device/keyfob/quick-start-guide) |        İç Mekan IP Kamera                      |  v1.0.0           |            [Görüntüle](/tr/video-alarm-device/indoor-ipc/specification) | [Görüntüle](/tr/video-alarm-device/indoor-ipc/quick-start-guide)   |
|       Akıllı Priz (US)       |   v1.0.0    | — | — |   Dış Mekan IP Kamera      |    v1.0.0    |                 [Görüntüle](/tr/video-alarm-device/outdoor-ipc/specification) | [Görüntüle](/tr/video-alarm-device/outdoor-ipc/quick-start-guide) |
|       Akıllı Priz (EU)       |   v1.0.0    | [Görüntüle](/tr/automation-device/smart-plug-eu/specification) | [Görüntüle](/tr/automation-device/smart-plug-eu/quick-start-guide) |   Dış Mekan PIR Sensörü(IR+MW)  |  v1.0.0  |  [Görüntüle](/tr/motion-sensor/outdoor-pir-sensor/specification) | [Görüntüle](/tr/motion-sensor/outdoor-pir-sensor/quick-start-guide) |
|       Akıllı Priz (UK)       |   v1.0.0    | — | — |   Kapı ve Pencere Sensörü(Maskeleme Önleyici)   |   v1.0.0  | [Görüntüle](/tr/door-sensor/door-window-masking-sensor/specification)  | [Görüntüle](/tr/door-sensor/door-window-masking-sensor/quick-start-guide)  |
|        Kablosuz Verici          |   v1.0.0    | [Görüntüle](/tr/integration/wireless-transmitter/specification) | [Görüntüle](/tr/integration/wireless-transmitter/quick-start-guide) |        Kablosuz Tekrarlayıcı        |   v1.0.0    |  [Görüntüle](/tr/hub/home-security-repeater/specification) |  [Görüntüle](/tr/hub/home-security-repeater/quick-start-guide) |

<br />

### Sembol açıklamaları

| **Sembol** | **Açıklama** |
| ------------------------------------------------------------ | ------------------------------------------------------------ |
| ![Danger](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/Danger.png)**Tehlike** | Önlenmediğinde ölüm veya ciddi yaralanmaya yol açabilecek tehlikeli bir durumu belirtir. |
| ![caution](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/caution.png)**Dikkat** | Önlenmediğinde ekipman hasarına veya performans düşüşüne yol açabilecek bir durumu belirtir. |
| ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/note.png)**Not** | Ana metindeki önemli noktaları vurgulayan veya tamamlayan ek bilgi verir. |

---



<br />

## Bölüm 1. Sisteme giriş

### 1.1 Sisteme genel bakış

● **Ürün konumlandırması:**

Roombanker, [kablosuz izinsiz giriş alarm sistemi](https://www.roombanker.com/solution/intrusion-detection/) merkezli akıllı güvenlik çözümlerine odaklanır. İş alanını [Enerji Yönetimi](https://www.roombanker.com/solution/energy-management/), [Çevresel Güvenlik](https://www.roombanker.com/solution/indoor-environmental-safety/) ve [Ev Otomasyonu](https://www.roombanker.com/solution/home-automation/) gibi uygulamalara genişletmiştir. Bu uygulamalar tek bir mobil uygulamayla yönetilebilir.

<br />

● **Uygulama senaryoları:**

Roombanker; [daireler](https://www.roombanker.com/solution/smart-apartment/), [evler ve villalar](https://www.roombanker.com/solution/smart-house/), [küçük mağazalar](https://www.roombanker.com/solution/smart-shops/), ofis binaları ve moteller gibi konut ve KOBİ kullanıcıları için güvenlik çözümleri sunar.

<br />

● **Sistem topolojisi:**

Sistem dört bileşenden oluşur: çevre birimleri, Hub, Roombanker Bulut ve RB Link uygulaması.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-214-75b9c5bb4e42.png" width="720" />
</div>




● **Çalışma ilkesi:**

[Ev Güvenlik Hub](https://www.roombanker.com/products/smart-hub/) sistemin merkezidir ve çevre birimleriyle **RBF** / **Zigbee** kablosuz protokolleri üzerinden iletişim kurar.

Alarm oluştuğunda Hub, alarmı **LAN** / **Wi-Fi** / **4G** üzerinden buluta bildirir, sirenleri 0,5 saniye içinde etkinleştirir ve kullanıcıları uygulamadan bilgilendirir. Kullanıcı sistemi devreden çıkardığında Hub sirenleri kapatır ve sensörleri devreden çıkarır.

<br />

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/note.png)**Note**
>
> [**RBF**](https://www.roombanker.com/technology/rbf-technology/), Roombanker’ın cihazlar arasındaki iletişimi geliştirmek için tasarladığı şifreli kablosuz protokoldür. Açık alanda menzili **3.500 m**’ye ulaşır. Kararlı, güvenli ve verimli kablosuz iletişim için TDMA, frekans atlama, güç ayarı ve düşük güç tüketimli çok bantlı iletim gibi teknolojiler kullanır.

<br />

### 1.2 Sistemin temel özellikleri

● Çok uzun menzil ve güvenilir iletim

● Gece gündüz güvenilir alarm koruması

● Farklı modlarda devreye alma/devreden çıkarma

● Anında alarm ve gerçek zamanlı bildirim

● Akıllı cihazları tek uygulamayla yönetme

● Kolay kurulum ve kendin yap imkânı

<br />

### 1.3 Hub teknik özellikleri

Ev Güvenlik Hub’ın iki modeli vardır — [**R2 PRO**](/tr/hub/home-security-hub-station/specification) ve [**R2**](/tr/hub/home-security-hub-pico/specification). Aşağıdaki tablo iki modeli kısaca karşılaştırır.

<table class="center">
  <thead>
    <tr>
      <th>Teknik özellikler</th>
      <th>Ev Güvenlik Hub (R2)</th>
      <th>Ev Güvenlik Hub (R2 PRO)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>İletim teknolojisi</td>
      <td>RBF</td>
      <td>RBF</td>
    </tr>
    <tr>
      <td>İletim yöntemi</td>
      <td colspan="2" style={{textAlign: 'center'}}>Çift yönlü kablosuz (RBF)</td>    
    </tr>
    <tr>
      <td>İletim frekansı</td>
      <td colspan="2" style={{textAlign: 'center'}}>868/915MHz (RBF)</td>
    </tr>
    <tr>
      <td>İletim güvenliği</td>
      <td colspan="2" style={{textAlign: 'center'}}>AES128 şifreleme (RBF)</td>
    </tr>
    <tr>
      <td>Bağlı çevre birimleri</td>
      <td>En fazla 64</td>
      <td>En fazla 128</td>
    </tr>
    <tr>
      <td>Kullanıcılar</td>
      <td colspan="2" style={{textAlign: 'center'}}>1 Süper Yönetici + 4 Yönetici + 32 Uygulama Kullanıcısı + 32 Yerel Kullanıcı</td>
    </tr>
    <tr>
      <td>Hücresel ağ</td>
      <td>/</td>
      <td>1 SIM (4G)</td>
    </tr>
    <tr>
      <td>Wi-Fi</td>
      <td colspan="2" style={{textAlign: 'center'}}>2.4G，802.11 b/g/n</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td colspan="2" style={{textAlign: 'center'}}>1 x RJ45, 10/100Mbps</td>
    </tr>
    <tr>
      <td>Yazılım Güncelleme</td>
      <td colspan="2" style={{textAlign: 'center'}}>Uygulama üzerinden OTA</td>
    </tr>
    <tr>
      <td>Güç kaynağı</td>
      <td colspan="2" style={{textAlign: 'center'}}>Type-C, 5VDC 2A</td>
    </tr>
    <tr>
      <td>Pil</td>
      <td>2500mAh 18650 battery</td>
      <td>2500mAh 18650 battery</td>
    </tr>
    <tr>
      <td>Yedek çalışma süresi</td>
      <td>8 saate kadar yedek güç</td>
      <td>8 saate kadar yedek güç</td>
    </tr>
    <tr>
      <td>Ağırlık</td>
      <td>302g</td>
      <td>320g</td>
    </tr>
    <tr>
      <td>Çalışma sıcaklığı</td>
      <td colspan="2" style={{textAlign: 'center'}}>-10°C ~ +45°C</td>
    </tr>
    <tr>
      <td>Boyutlar (G×Y×D)</td>
      <td colspan="2" style={{textAlign: 'center'}}>150mm x 150mm x 37mm</td>
    </tr>
  </tbody>
  </table>




---



<br />

## Bölüm 2. Ev Güvenlik Hub'ı başlatma

### 2.1 Uygulamayı yükleme

1. Uygulamayı indirip yüklemek için aşağıdaki QR kodunu tarayın veya **Google Play** ya da **App Store**'da “RB Link” araması yapın.

   <div align="center">
     <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/image-20231221181603900.png" width="200" />
   </div>

2. Uygulamadaki yönergeleri izleyerek e-posta adresinizle kaydolun ve hesabınıza giriş yapın.

   > ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/note.png)**Not:** *Şu anda hesap kaydı yalnızca e-posta ile yapılabilir.*

<br />

### 2.2 Ev Güvenlik Hub ekleme

1. Şarj kablosunu Ev Güvenlik Hub'a takın ve güç anahtarını açın. Ortadaki gösterge sürekli yeşil yanıp sönmeye başlayana kadar bekleyin.

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Cloud%20Indicator%20-%20ON(1).jpg" width="300" />
</div>


> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/note.png)**Not:** 
>
> - *Gösterge iki dakika içinde yeşil yanıp sönmeye başlamazsa, gösterge yanıp sönene kadar Ev Güvenlik Hub'ın üstündeki “Cloud” düğmesini 5 saniye basılı tutun.*

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231221192125357.png" width="300" />
</div>


2. Ana sayfaya gidin ve “**+**” simgesine dokunun. Cihazın veya ambalajın üzerindeki QR kodunu tarayarak Ev Güvenlik Hub'ı ekleyin.

3. Cihazı aşağıdaki yöntemlerle internete bağlayabilirsiniz:

   - **Wi-Fi**:

     Uygulamadaki yönergeleri izleyerek Wi-Fi bağlantısını kurun.

     <br />

   - **Ethernet** veya **Hücresel ağ**

     Ağ kablosunu takarak veya SIM kartı yerleştirerek internete bağlanın. Bağlantı düzgün çalıştığında Hub, kullanıcı müdahalesi olmadan bulut platformuna bağlanır.

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231221193658820.png" width="200" />
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231221193711007.png" width="200" />
</div>




> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not:** *Ağ kesintilerine karşı sistemi kullanırken üç ağ yönteminin de uygulanması önerilir.*



Bağlantı başarılı olduğunda Bulut göstergesi `mavi` renge döner.

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231221194505174.png" width="300" />
</div>


4. Ev Güvenlik Hub başarıyla eklendiğinde cihazı yeniden adlandırabilirsiniz.

<br />

### 2.3 Ana sayfa görünümü

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231221194703486.png" width="300" />
</div>


1. QR kodunu tarayarak Hub ekleyin.
2. Hub yönetim sayfasını açmak için dokunun.
3. Hızlı devreye alma/devreden çıkarma.
4. Özel sahnelerin görüntülendiği alan.
5. Çevre birimlerinin görüntülendiği alan.

<br />

### 2.4 Hub durumuna giriş

#### 2.4.1 Hub simgeleri

Hub durumuna ilişkin bazı bilgiler simgelerle gösterilir.

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/image-20240808151151516.png" width="300" />
</div>



| Simge | Açıklama |
| :----------------------------------------------------------: | ------------------------------------------------------------ |
| ![Wi-Fi](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Wi-Fi.png) | Hub'ın şu anda bulut sunucusuna Wi-Fi üzerinden bağlı olduğunu gösterir. |
| ![Ethernet](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Ethernet.png) | Hub'ın şu anda bulut sunucusuna Ethernet üzerinden bağlı olduğunu gösterir. |
| ![4G](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/4G.png) | Hub'ın şu anda bulut sunucusuna Hücresel Ağ üzerinden bağlı olduğunu gösterir. |
| <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/image-20240808150719318.png" width="28" /> | Sistemde veya çevre birimlerinde sorun olduğunu gösterir. Ayrıntılar için dokunun. |
| ![Battery Level](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Battery%20Level.png) | Lityum pil seviyesi |
| ![room](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/room.png) | Oda yönetimi. <br />*Ayrıntılar için [Bölüm 3. Oda yönetimi](#charter-3-room-management) bölümüne bakın.* |

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not:** *Aynı anda birden fazla ağ yöntemi kullanılabiliyorsa öncelik sırası şöyledir: `Ethernet` > `Wi-Fi` > `Hücresel Ağ`. Yalnızca o anda kullanılan yöntemin simgesi gösterilir.*

#### 2.4.2 Hub durumu

Hub durumlarını RB Link uygulamasında görüntüleyebilirsiniz.



<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-230-cd119bab7e55.png" width="250" />
</div>



| **Parametre** | **Açıklama** |
| :------------------------: | ------------------------------------------------------------ |
| İlişkili sahneler | Hub ile ilişkilendirilmiş sahne sayısı |
| Güç kaynağı | Hub'ın güç kaynağı durumu<br />**Bağlı** - Hub güç kaynağına bağlıdır<br />**Bağlı değil** - Güç kaynağı yoktur |
| Ethernet | Hub'ın Ethernet üzerinden internet bağlantısı:<br />**Bağlı** - Hub Ethernet üzerinden buluta bağlanabilir<br />**Bağlı değil** - Hub Ethernet üzerinden buluta bağlanamaz |
| Wi-Fi | Hub'ın Wi-Fi üzerinden internet bağlantısı. Wi-Fi ayarlarına gitmek için dokunun:<br />![Wi-Fi](https://dusunprj.oss-us-west-1.aliyuncs.com/Wi-Fi.png)- Hub Wi-Fi üzerinden buluta bağlanabilir<br />![Wifi lost](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Wifi%20lost.png)- Hub Wi-Fi üzerinden buluta bağlanamaz |
| Hücresel Ağ | Hub'ın mobil internete bağlantısı:<br />**Bağlı** - Hub Hücresel Ağ üzerinden buluta bağlanabilir.<br />**Bağlı değil** - Hub Hücresel Ağ üzerinden buluta bağlanamaz |
| Pil durumu | Cihazın pil seviyesi |
| Kapak durumu | Hub söküldüğünde tepki veren kurcalama anahtarının durumu:<br />**Normal** - Hub arka panele takılıdır<br />**Tetiklendi** - Hub arka panelden çıkarılmıştır |
| Kablosuz gürültü seviyesi (dBm) | Çevre koşulları Hub'ın gürültü seviyesini etkiler. Gürültü seviyesinin `-128 `~ `-95` dBm aralığında olduğu bir konuma kurulum önerilir. |


### 2.5 Alarm İzleme Merkezi (ARC) ayarları

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-233-6c7708a21639.png" width="300" />
</div>


Alarm İzleme Merkezi (ARC) hizmetine abone olduktan sonra kurulum görevlisi veya ARC size görselde gösterilen gerekli bilgileri verir. Bilgileri girip kaydettiğinizde ARC hizmeti etkinleşir. Evinizde tetiklenen alarmlar ARC'ye hemen bildirilir.

| **Parametre** | **Açıklama** |
| -------------------- | ----------------------------------------------------------------------------------------------------- |
| Protokol türü | SIA veya CID |
| Alt protokol | Standart protokol için Default seçin. Diğer protokoller için kılavuza bakın. |
| UTC | Açıkken protokol saati UTC kullanır; kapalıyken Hub'ın saat dilimi kullanılır. |
| Ana adres | Birincil IP adresi ve port (gerekli) |
| Yedek adres | İkincil IP adresi ve port (isteğe bağlı) |
| İletim modu | TCP veya UDP |
| Ping aralığı | Kalp atışı aralığı (isteğe bağlı; etkinleştirildiğinde yapılandırılabilir) |
| Periyodik rapor testi | Süre 1 dk ~ 23 sa 59 dk arasında ayarlanabilir; varsayılan 1 saattir (isteğe bağlı, etkinleştirildiğinde yapılandırılabilir). |
| Hesap numarası | ARC tarafından atanır |
| Şifreleme | İlgili anahtarla AES-128, AES-192 veya AES-256 (isteğe bağlı) |

<br />

### 2.6 Hub ayarları

#### 2.6.1 Temel bilgiler

Parametreleri yapılandırmak için Hub sayfasının sağ üst köşesindeki "![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)" simgesine dokunun.

| **Parametre** | **Açıklama** |
| -------------- | ------------------------------------------------------------ |
| Cihaz adı | İsterseniz cihaz adına dokunup bir takma ad girin. |
| Cihaz modeli | Cihaz modelini gösterir. |
| IP adresi | Cihazın IP adresini gösterir. |
| MAC adresi | Cihazın MAC adresini gösterir. |
| Seri numarası | Cihazın seri numarasını gösterir. |
| Sürüm numarası | Cihazın mevcut yazılım sürümünü gösterir. Yeni sürüm varsa dokunarak OTA üzerinden güncelleyebilirsiniz. |

#### 2.6.2 Kullanım kılavuzu

Hub Hızlı Başlangıç Kılavuzunu görüntülemek için dokunun ([R2](/tr/hub/home-security-hub-pico/quick-start-guide) / [R2 PRO](/tr/hub/home-security-hub-station/quick-start-guide)).

### 2.7 Kullanıcı yönetimi

Kullanıcı yönetimi hakkında ayrıntılar için [Bölüm 5. Kullanıcı yönetimi](#charter-5-user-management) bölümüne bakın.

### 2.8 Sistem

#### 2.8.1 **Saat dilimi**

  **>** simgesine dokunup saat diliminizi seçin. Saat otomatik güncellenir.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-235-050d2fb42369.png" width="300" />
</div>



#### 2.8.2 **Yaz saati uygulaması**

  “DST” seçeneğine dokunun. Yaz saati uygulamasını açıp kapatabilir, başlangıç ve bitiş zamanlarını belirleyip kaydedebilirsiniz. Saat otomatik güncellenir.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-236-d996a6caa63b.png" width="300" />
</div>

#### 2.8.3 **Cihaz dili**

Dil ayarlandıktan sonra SMS mesajları bu dilde görüntülenir.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-237-0f55209cb13b.png" width="300" />
</div>

#### 2.8.4 **Wi-Fi**

Wi-Fi bağlantısını yeniden yapılandırmak için dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-238-ea08d500a083.png" width="300" />
</div>

- **Etkinleştir**, <br />Açık: Wi-Fi ağını etkinleştirir.<br /> Kapalı: Wi-Fi ağını devre dışı bırakır.<br />

#### 2.8.5 **Hücresel Ağ**

  - **Etkinleştir** — Açık konumu hücresel ağı etkinleştirir, kapalı konumu devre dışı bırakır.

  - **Kullanıcı adı**, **Şifre** ve **APN** — SIM kartı taktığınızda Hub gerekli bilgileri otomatik olarak alır ve ağa bağlanır. Bağlanamazsanız bilgileri operatörünüzden alıp elle yapılandırın.

    <div align="center">
      <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-239-245e69b62c22.png" width="300" />
    </div>

  - **SIM PIN** — Sistem SIM PIN kodunun ayarlanmadığını bildirirse kartı kullanmak için SIM PIN kodunu girin. Kart kilitliyse kilidi açtırmak için operatörünüzle görüşün.

    <div align="center">
      <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-240-2dbed0ceefc2.png" width="300" />
    </div>
    
  - **Varsayılan LTE anteni** — LTE modülünün kendi anteni için Dahili Anten, harici anten için Harici Anten seçeneğini seçin. Geçişten önce harici antenin doğru takıldığından emin olun.

    <div align="center">
      <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-241-fb07e89bb67e.png" width="300" />
    </div>
    
  - **Kullanılan veri (bu ay)** — Güncel veri kullanımını gösterir.
  > ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not:** *Cihazın veri kullanım hesabı operatörünkinden farklı olabilir. Kesin kullanım miktarı için faturayı kontrol edin.*

  - **Aylık veri kotası** — Bir veri kullanım sınırı belirleyebilirsiniz. Sınır aşıldığında uygulama bildirim gönderir.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-242-77ec55debd5b.png" width="300" />
</div>


#### 2.8.6 **Kablolu ağ yapılandırması**

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-243-a61048c2e404.png" width="300" />
</div>

- **Etkinleştir**<br />Açık: Kablolu ağı etkinleştirir.<br /> Kapalı: Kablolu ağı devre dışı bırakır.<br />
- **DHCP**<br />Açık: DHCP etkindir.<br /> Kapalı: Statik IP etkindir. IP adresini, alt ağ maskesini, varsayılan ağ geçidini ve DNS sunucusu adresini elle yapılandırabilirsiniz.<br />
- **Statik IP ayarları**: DHCP yerine statik IP kullanırken aşağıdaki bilgileri elle girin:<br />

| **Parametre** | **Açıklama** |
| :-----------------------: | ------------------------------------------------------------|
| IP adresi | Cihazın ağdaki benzersiz tanımlayıcısıdır (ör. 192.168.1.100). Yönlendirici/ağ geçidiyle aynı alt ağda olmalı ve başka cihazlarla çakışmamalıdır. |
| Alt ağ maskesi | IP adresinin ağ ve ana bilgisayar bölümlerini tanımlar. Yaygın değer: 255.255.255.0 (/24 alt ağı). |
| Varsayılan ağ geçidi | Genellikle internet gibi dış ağlara erişimde kullanılan yönlendiricinin IP adresidir (ör. 192.168.1.1). |
| DNS sunucusu adresi | Alan adlarını çözümlemek için kullanılan DNS sunucusunun adresidir (ör. 8.8.8.8 veya 114.114.114.114). |


#### 2.8.7 **Önce Hücresel Ağ**

Cihazın ağ bağlantısı önceliğini ayarlar.<br />
- Açık: Hücresel Ağ → Ethernet → Wi-Fi<br />
- Kapalı: Ethernet → Wi-Fi → Hücresel Ağ<br />
(Devre dışı bağlantılar atlanır.)<br />
<br />

#### 2.8.8 **Ağ güvenliği**

- Açık: Hub, AirSnitch saldırılarına karşı koruma sağlayabilir.<br />
- Kapalı: AirSnitch saldırısına karşı koruma yoktur.<br />

#### 2.8.9 **Hata kontrolü**

  Arıza algılama kurallarını yapılandırabilirsiniz. İşlev açıldığında Hub düzenli kontroller yapar ve ilgili bilgileri belirlenen kurallara göre iletir.

| **Parametre** | **Anlamı** |
| :-------------------: | ------------------------------------------------------------ |
| Pil bağlantısı kesildi | Pilin doğru çalıştığından emin olmak için bağlantıyı izler.<br />**Açık** — İzleme etkin.<br />**Kapalı** — İzleme devre dışı. |
| Düşük pil | Pil seviyesinin %20’nin altına düşüp düşmediğini izler.<br />**Açık** — İzleme etkin.<br />**Kapalı** — İzleme devre dışı. |
| Ethernet bağlantısı kesildi | Ethernet bağlantısını izler ve kesinti belirlenen süreyi aşarsa uygulamaya uyarı gönderir. |
| Wi-Fi bağlantısı kesildi | Wi-Fi bağlantısını izler ve kesinti belirlenen süreyi aşarsa uygulamaya uyarı gönderir. |
| Hücresel ağ bağlantısı kesildi | Hücresel ağ bağlantısını izler ve kesinti belirlenen süreyi aşarsa uygulamaya uyarı gönderir. |
| Harici güç kesildi | Harici güç kaynağının bağlantısını izler.<br />**Açık** — İzleme etkin.<br />**Kapalı** — İzleme devre dışı. |

#### 2.8.10 **Anten ayarları**

Geçiş yapmadan önce harici antenin doğru takıldığından emin olun.
- **Dahili anten** — Hub’ın dahili antenini kullanır.
- **Harici anten** — Hub’ın harici antenini kullanır.

#### 2.8.11 **24 saat kapak algılama**

  Varsayılan olarak kapalı olan bu işlev Hub’a müdahaleyi algılar ve cihazın söküldüğünü tespit ederse alarm verir. Hem kurulu hem de devreden çıkarılmış durumda kullanılabilir.
  
<br />

#### 2.8.12 **Devreye alma kontrolü**

**Ayar yolu: Hub Ayarları → Sistem → Devreye Alma Kontrolü (varsayılan: Kapalı)**<br />
Etkinleştirildiğinde, devreye alma sırasında bir alt cihazda hata varsa onay hatırlatması görünür. Anahtarlık Kumandası veya Tuş Takımıyla devreye alırken bir sensör arızalıysa ikinci kez onaylamak için devreye alma düğmesine yeniden basın.<br />
1. Mobil uygulamayla devreye alırken ikinci onay penceresi açılır. Kullanıcı onay verdikten sonra sistem devreye alınır.<br />
2. Anahtarlık Kumandasıyla devreye alırken LED 10 saniye kırmızı yanıp söner. Bu 10 saniye içinde Devreye Al düğmesine yeniden basarsanız işlem başarılı olur; aksi halde başarısız olur.<br />
3. Tuş Takımıyla devreye alırken LED 10 saniye kırmızı yanıp söner. Bu 10 saniye içinde Devreye Al düğmesine yeniden basarsanız işlem başarılı olur; aksi halde başarısız olur.<br />
<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-244-490587b2786a.png" width="300" />
</div>


### 2.9 İletişim

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-245-5ba9faf90342.png" width="300" />
</div>


* **Hub çevrimdışı zaman aşımı**

Bu süre içinde Hub sık sık çevrimiçi/çevrimdışı olursa çevrimdışı bildirimi almazsınız. Gecikme veya durum eşzamanlaması nedeniyle süre değişebilir.


### 2.10 Bakım {#255-maintenance}

- **Yürüyüş testi**

  Yürüyüş testini açın ve doğru kurulup yapılandırıldıklarını kontrol etmek için sensörleri tek tek tetikleyin. Test sırasında alarm bildirimi gönderilmez, yalnızca sensör göstergeleri kırmızı yanıp söner. Sensör bir alarm olayı algıladığında durumun `Tetiklenmedi` yerine `Tetiklendi` olarak değiştiğini de görebilirsiniz.

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/note.png)**Not:** *Yürüyüş testi en fazla 20 dakika sürer ve ardından otomatik kapanır.*

- **Yazılım Güncelleme**

  Burada cihazın geçerli yazılım sürümü gösterilir. Yeni bir sürüm varsa güncellemek için dokunun.

- **Cihazı sıfırlama**

  - **Hub’ı yeniden başlat** — Ayarları değiştirmeden Hub’ı yeniden başlatmak için `Yeniden Başlat` düğmesine dokunun.
  - **Fabrika ayarları** — Tüm ayarları fabrika değerlerine döndürmek için `Geri Yükle` düğmesine dokunun.
  - **Ağı sıfırla** — Dedektörleri ve çevre birimlerini koruyarak ağ ayarlarını sıfırlamak için `Varsayılan` düğmesine dokunun.

- **SSH**

  SSH açıkken teknik destek ekibimiz cihazınızdaki sorunları uzaktan gidermenize yardımcı olabilir. SSH varsayılan olarak kapalıdır. Yalnızca siz ve diğer yöneticiler açabilirsiniz.

### 2.11 Veri dışa aktarma
<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-246-d2251162f79e.png" width="300" />
</div>

<br />

**Yol: Hub Ayarları → Bakım → Veri Dışa Aktarma**<br />
Sıcaklık ve nem, Akıllı Priz ve Duvar Anahtarı için günlük geçmiş verilerin dışa aktarılmasını destekler. Dışa aktarma 30 dakikada bir yapılabilir.<br />
Dışa aktarılan veriler Excel dosyasına dönüştürülür ve e-posta adresinize gönderilir.<br />

---


<br />



## Bölüm 3. Oda yönetimi {#charter-3-room-management}

● **Oda tanımı:** Çevre biriminin evde kurulu olduğu alan.

● **Odanın işlevi:** Her çevre birimi yalnızca bir odaya atanabilir. Yöneticiler farklı odalar için farklı kullanıcılara yönetim izinleri verebilir.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-247-8c0894c3f5ae.png" width="500" />
</div>





> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not:** *Yukarıdaki öneriler referans amaçlıdır ve evin planına/türüne göre değişebilir. İhtiyaçlarınıza göre oda bölümlemesini ve Hub ya da çevre birimlerinin konumlarını ayarlamanız gerekebilir.*

### 3.1 Oda oluşturma

Odalarınızı görmek için Hub yönetim sayfasındaki "![room](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/room.png)" simgesine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-248-d9456603b16f.png" width="300" />
</div>


Yeni oda eklemek için `Yeni Oda Oluştur` seçeneğine dokunun. Oda adını kendiniz yazabilir veya uygulamanın önerdiği adlardan birini seçebilirsiniz.

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not:** *Bir Hub en fazla 64 odayı destekler.*

### 3.2 Odayı yeniden adlandırma

Adını değiştirmek istediğiniz odaya dokunun ve yeni adı girin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-249-5a89b422766e.png" width="300" />
</div>



### 3.3 Odayı silme

Odayı silmek için listedeki oda üzerinde sola kaydırın ve `Sil` seçeneğine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-250-fad473f1f4d5.png" width="300" />
</div>


> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not:** *Odayı silmeden önce içindeki tüm cihazları kaldırın.*

### 3.4 Belirli bir odadaki çevre birimlerini görüntüleme

İlişkili tüm çevre birimlerini görüntülemek için Hub yönetim sayfasında ilgili odaya dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-251-b112c4126135.png" width="250" />
</div>



---



<br />

## Bölüm 4. Çevre birimi ayarları {#charter-4-peripheral-setting}



### 4.1. Çevre birimi ekleme

Ev Güvenlik Sistemi kablosuz çevre birimlerini eklemek için iki yöntem sunar:

● **QR koduyla:** çevre birimlerini `tek tek` ekleme.

● **Eşleştirme moduyla:** birden fazla çevre birimini `toplu olarak` ekleme.

#### Seçenek 1: QR koduyla ekleme

Bu yöntemle RBF kablosuz çevre birimlerini, cihazın veya ambalajının üzerindeki QR kodunu tarayarak tek tek ekleyebilirsiniz. QR koduyla eklemek için aşağıdaki yönergeleri izleyin.

<br />

1. RB Link uygulamasını açın. Hub ana sayfasına gitmek için Hub adına dokunun.
2. Sağ üst köşedeki `+` simgesine, ardından telefon kamerasıyla cihazın QR kodunu taramak için `Tara` seçeneğine dokunun.
3. QR kodu tarandığında uygulamada **Cihaz Ekleme Kılavuzu** açılır. Cihazı yönergelere göre çalıştırın ve ekleme işlemini başlatmak için `İleri` seçeneğine dokunun.
4. Cihaz eklendiğinde bir odaya atayın ve cihaz adını düzenleyin.
5. Ekleme işlemini tamamlamak için `Tamam` seçeneğine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-252-95e58c2e8798.png" width="700" />
</div>


Bu adımlar tamamlandığında cihaz, atandığı odanın veya **Akıllı Ev** bölümünün ürün listesinde görünür.

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not:**
>
> - QR koduyla ekleme yalnızca ambalajında "![RBF green (1)](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/RBF%20green%20(1).png)" işareti bulunan RBF çevre birimlerinde desteklenir; Bluetooth ve Zigbee çevre birimleri bu yöntemle eklenemez.
> - Duvar Anahtarının güç kaynağı olarak şebeke elektriğine (110V~ / 220V~) bağlanması gerektiğinden, kablo bağlantısı yapmadan önce QR koduyla ekleme yöntemi önerilir.

#### Seçenek 2: Eşleştirme moduyla ekleme

Cihazları toplu eklemek için ana sayfada "Çevre Birimi Ekle" seçeneğine dokunun. Videodaki yönergeleri izleyerek cihazları eşleştirme moduna alın; cihazlar uygulamaya otomatik olarak eklenir.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-254-33b70ab14bf1.png" width="600" />
</div>





> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not:**
>
> - Duvar Anahtarı dışındaki cihazları eşleştirme moduyla eklemeniz önerilir.
> - Eşleştirme işleminden sonra Anahtarlık Kumandasını bir kullanıcıya atayın.
> - Eşleştirme işleminden sonra Tuş Takımının hangi odaları kontrol edebileceğini ayarlayın.

<br />

### 4.2 Çevre birimi simgeleri

| Simge | Açıklama |
| :----------------------------------------------------------: | ------------------------------------------------------------ |
| ![Signal](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Signal.png) | Kablosuz çevre birimi ile Hub arasındaki sinyal gücü. |
| ![Battery](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Battery.png) | Cihazın pil durumu. Kırmızı düşük pil seviyesini belirtir. |
| ![alarm](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/alarm.png) | Cihaz veya kurcalama alarmının tetiklendiğini gösterir. |
| ![motion](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/motion.png) | PIR hareket alarmı tetiklendi.<br />**Yalnızca PIR Sensörü için.* |
| ![water leak](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/water%20leak.png) | Su kaçağı alarmı tetiklendi.<br />**Yalnızca Su Kaçağı Dedektörü için.* |
| ![smoke](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/smoke.png) | Duman alarmı tetiklendi.<br />**Yalnızca Duman Dedektörü için.* |
| ![charging](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/charging.png) | Güneş paneli pili şarj ediyor.<br />**Yalnızca Dış Mekan Sireni için.* |

<br />

### 4.3 PIR Sensörü

**PIR Sensörü hakkında daha fazla bilgi için [Teknik Özellikler](/tr/motion-sensor/pir-sensor/specification) ve [Hızlı Başlangıç Kılavuzu](/tr/motion-sensor/pir-sensor/quick-start-guide) belgelerine bakın: [PIR Sensörleri](https://www.roombanker.com/products/pir-sensor/).

#### 4.3.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-262-f1438b01030e.png" width="300" />
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-263-1c79d6f95147.png" width="300" />
</div>


| **Görünüm** | **Açıklama** |
| ------------------- | ------------------------------------------------------------ |
| **LED göstergesi** | Kırmızı / Yeşil / Turuncu<br />**Alarm durumunu, sinyal gücünü ve Beni Bul durumunu gösterir.* |
| **Kayıt düğmesi** | PIR Sensörünü Hub'a eklemek için 5 saniye basılı tutun.<br />**Yalnızca çevre birimini yeniden eklemek veya başka bir Hub'a bağlamak için kullanılır.* |
| **PIR lensi** | Fresnel lens<br />**Algılama alanındaki hareketi tespit eder.* |
| **Gövde kilidi** | PIR Sensörünün gövdesini kilitlemek/açmak için çevirin. |

#### 4.3.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-264-a43b01ca2309.png" width="250" />
</div>


| **Parametre** | **Değer** | **Açıklama** |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahneler** | 0 ~ 64 | PIR Sensörüyle ilişkilendirilmiş özel sahnelerin sayısını gösterir. Sahneleri görmek ve yapılandırmak için dokunabilirsiniz.<br />**Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
| **Kurma Durumu** | Devrede / Devre dışı | PIR Sensörünün devreye alınma durumunu gösterir. Devredeyken hareketi algılar ve alarmı hemen Hub'a bildirir.<br />**Enerji tasarrufu için PIR Sensörü uyku moduna geçer.* |
| **Alarm Durumu** | Normal / Alarm | PIR Sensörünün tetiklenip tetiklenmediğini gösterir.<br />**Alarm yalnızca PIR Sensörü devredeyken tetiklenir.* |
| **Kapak durumu** | Normal / Tetiklendi | PIR Sensörünün kapağının açık olup olmadığını gösterir. |
| **Sinyal Gücü** | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | PIR Sensörü ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** | Çevrimiçi / Çevrimdışı | PIR Sensörü ile Hub arasındaki bağlantıyı gösterir.<br />**Durum çevrimdışıysa PIR Sensörü çalışmaz.* |
| **Pil Durumu** | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | PIR Sensörünün pil seviyesini gösterir.<br />**Pil azaldığında simge kırmızıya döner ve uygulamaya arıza bildirimi gelir.* |

#### 4.3.3 Ayarlar

“**Ayarlar**” sayfasını açmak için sağ üst köşedeki "![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)" simgesine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-267-5df06a400922.png" width="250" />
</div>


| **Parametre** | **Değer** | **Açıklama** |
| :-----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **Temel Bilgiler** | / | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyin. Cihaz adını burada değiştirebilirsiniz. |
| **Oda Ekle** | ![image-20231221233352230](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-268-b17c3e0e8049.png) | Daha önce oluşturduğunuz odalardan birini seçip PIR Sensörünü bu odaya bağlayın.<br />**Belirli bir odaya bağlandığında sensör o odanın ürün listesinde görünür ve oda devreye alındığında algılama yapmaya başlar.* |
| **Beni Bul** | ![PIR find me](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/PIR%20find%20me.png) | Çok sayıda cihaz arasından PIR Sensörünü bulmanızı sağlar. Etkinleştirildiğinde sensörün göstergesi yeşil yanıp söner. |
| **Sinyal Gücü Testi** | ![image-20231221233412208](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-270-66e93577b881.png) | Kurulum yeri seçmenize yardımcı olmak için bulunduğu konumda PIR Sensörü ile Hub arasındaki sinyal gücünü ölçer. Etkinleştirildiğinde sensör göstergesini ve uygulamadaki geri bildirimi izleyin. |
| **Alarm LED göstergesi** | Açık / Kapalı | Açıkken alarmda gösterge yanar; kapalıyken alarm sırasında yanmaz. |
| **Kurulum Testi** | ![PIR Test](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/PIR%20Test.png) | PIR Sensörünün doğru kurulup kurulmadığını test eder. İşlevi açıp odada yürüyerek sensörün hareketi algılayıp alarmı tetiklediğini kontrol edin. Algılama başarılı olduğunda gösterge kırmızı yanıp söner. |
| **Kurcalama algılama** | Açık / Kapalı | Kurcalama algılama açıkken Hub devredeyken kurcalama anahtarı tetiklenirse alarm verilir.<br />İşlevin çalışması için PIR Sensörü mafsallı brakete takılmalıdır. |
| **Algılama Hassasiyeti** | Yüksek / Orta / Düşük | Yanlış ve kaçırılan alarmları azaltıp algılama doğruluğunu artırmak için hassasiyeti kurulum ortamına göre ayarlayın. |
| **Yazılım Güncelleme** | / | Cihaz yazılımı OTA üzerinden uzaktan güncellenebilir. Hub internete bağlıyken sistem yeni sürümleri düzenli kontrol eder; güncellemeleri mobil uygulamadan indirip yükleyebilirsiniz. |
| **Cihazı Devre Dışı Bırak** | Açık / Kapalı | Açıkken PIR Sensörünün alarmları ve arıza bildirimleri Hub'a ve uygulamaya yüklenmez.<br />**Cihazı yalnızca arızalıysa devre dışı bırakın. Alarm algılanmayabileceği için olası yaralanma veya maddi hasar riskini göz önünde bulundurun.* |
| **Ana Sayfada Göster** | Açık / Kapalı | Etkinleştirildiğinde PIR Sensörü ana sayfada görünür ve hızlı işlem yapabilirsiniz. |
| **Kullanıcı Kılavuzu** | / | PIR Sensörünün kullanım kılavuzunu görüntülemek için dokunun. |
| **Cihazı Sil** | / | PIR Sensörünü Hub'dan siler. |
| **24 saat alarmı** | Açık / Kapalı | PIR Sensörünü 24 saat devrede tutar; sensör etkinleştiğinde alarm verir. |

<br />

### 4.4 Kapı ve Pencere Sensörü

**Kapı ve Pencere Sensörü hakkında daha fazla bilgi için [Teknik Özellikler](/tr/door-sensor/door-magnetic-sensor/specification) ve [Hızlı Başlangıç Kılavuzu](/tr/door-sensor/door-magnetic-sensor/quick-start-guide) belgelerine bakın: [Kapı ve Pencere Sensörü](https://www.roombanker.com/products/door-magnetic-sensor/).

#### 4.4.1 Görünüm

![Window](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-272-f2885e84d669.png)

| **Görünüm** | **Açıklama** |
| --------------------------------- | ------------------------------------------------------------ |
| **LED göstergesi** | Kırmızı / Yeşil / Turuncu<br />**Alarm durumunu, sinyal gücünü ve Beni Bul durumunu gösterir.* |
| **Kayıt düğmesi** | Kapı ve Pencere Sensörünü Hub'a eklemek için 5 saniye basılı tutun.<br />**Yalnızca çevre birimini yeniden eklemek veya başka bir Hub'a bağlamak için kullanılır.* |
| **Kurcalama anahtarı / düğmesi** | Kapaktaki kurcalama alarmını algılar. |

#### 4.4.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-273-896ef2793433.png" width="250" />
</div>


| **Parametre** | **Değer** | **Açıklama** |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahneler** | 0 ~ 64 | Sensörle ilişkilendirilmiş özel sahnelerin sayısını gösterir. Sahneleri görmek ve yapılandırmak için dokunabilirsiniz.<br />**Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
| **Kurma Durumu** | Devrede / Devre dışı | Sensörün devreye alma durumunu gösterir. Devredeyken açılma/kapanma olaylarını algılayıp alarmı Hub'a hemen bildirir. |
| **Alarm Durumu** | Normal / Alarm | Sensörün tetiklenip tetiklenmediğini gösterir. |
| **Kapak durumu** | Normal / Tetiklendi | Sensör kapağının açık olup olmadığını gösterir. |
| **Sinyal Gücü** | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Sensör ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** | Çevrimiçi / Çevrimdışı | Sensör ile Hub arasındaki bağlantıyı gösterir.<br />**Çevrimdışıysa sensör çalışmaz.* |
| **Pil Durumu** | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Sensörün pil seviyesini gösterir.<br />**Pil azaldığında simge kırmızıya döner ve uygulamaya arıza bildirimi gelir.* |

#### 4.4.3 Ayarlar

“**Ayarlar**” sayfasını açmak için sağ üst köşedeki "![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)" simgesine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-274-f54a36a4a974.png" width="250" />
</div>



| **Parametre** | **Değer** | **Açıklama** |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **Temel Bilgiler** | / | MAC adresi ve seri numarası gibi cihaz bilgilerini görüntüleyin; cihaz adını da düzenleyebilirsiniz. |
| **Oda** | ![image-20231222100954161](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-275-db9931199c16.png) | Önceden oluşturulan odalardan birini seçip sensörü bu odaya bağlayabilirsiniz.<br />**Sensör odanın ürün listesinde görünür ve alarm yalnızca oda devredeyken tetiklenir.* |
| **Beni Bul** | ![MC Find me](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/MC%20Find%20me.png) | Çok sayıda cihaz arasından Kapı ve Pencere Sensörünü bulmanızı sağlar. Etkinleştirildiğinde göstergesi yeşil yanıp söner. |
| **Sinyal Gücü Testi** | ![image-20231222101005495](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-277-5610285e3f1e.png) | Doğru kurulum yerini seçmenize yardımcı olmak için sensör ile Hub arasındaki sinyal gücünü ölçer. Etkinleştirildiğinde sensör göstergelerini ve uygulama geri bildirimini izleyin. |
| **Alarm LED göstergesi** | Açık / Kapalı | Açıkken alarm sırasında gösterge yanar; kapalıyken yanmaz. |
| **Kurulum Testi** | ![MC Test](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/MC%20Test.png) | Sensörün doğru kurulup kurulmadığını test eder.<br />İşlevi açıp kapı veya pencereyi açarak algılama ve alarm tetikleme işlevini kontrol edin. Başarılı algılamada gösterge kırmızı yanıp söner. |
| **Cihazı Devre Dışı Bırak** | Açık / Kapalı | Açıkken sensörün alarmları ve arıza bildirimleri Hub'a ve uygulamaya yüklenmez.<br />**Yalnızca cihaz arızalıysa devre dışı bırakın. Alarm algılanmayabileceği için yaralanma veya maddi hasar riskini göz önünde bulundurun.* |
| **Ana Sayfada Göster** | Açık / Kapalı | Etkinleştirildiğinde sensör ana sayfada görünür ve hızlı işlem yapabilirsiniz. |
| **Kullanıcı Kılavuzu** | / | Kapı ve Pencere Sensörünün kullanım kılavuzunu açmak için dokunun. |
| **Cihazı Sil** | / | Kapı ve Pencere Sensörünü Hub'dan siler. |
| **24 saat alarmı** | Açık / Kapalı | Sensörü 24 saat devrede tutar; sensör etkinleştiğinde alarm verir. |

<br />

### 4.5 Panik Butonu

[Panik Butonu](https://www.roombanker.com/products/panic-button/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/panic-button/panic-button/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/panic-button/panic-button/quick-start-guide) bağlantılarına dokunun.

#### 4.5.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-279-1852a31674b7.png" width="400" />
</div>


| **Görünüm** | **Açıklama**                                              |
| -------------- | ------------------------------------------------------------ |
| LED göstergesi  | Kırmızı / Yeşil / Turuncu<br />*Alarm, sinyal gücü ve Beni Bul durumlarını gösterir.* |
| Alarm düğmesi   | 1. Panik alarmı vermek için basın.<br /> 2. Eşleştirme moduna geçmek için 10 saniye basılı tutun.<br />*Bu mod yalnızca Panik Butonunu yeniden eklemek veya başka bir Hub’a bağlamak için kullanılır.* |

#### 4.5.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-280-121cc3864584.png" width="250" />
</div>



|    **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne** |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|    **Kurma Durumu**    |                       24 saat kurulu                        | Sistem kurulu olsun veya olmasın Panik Butonu 7/24 çalışır. |
|   **Alarm Durumu**   |                        Normal / Alarm                        | Panik Butonuna basılıp basılmadığını gösterir.            |
|  **Pil Durumu**  | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Panik Butonunun pil seviyesini gösterir.                     |



#### 4.5.3 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-281-9362544c9715.png" width="250" />
</div>


|      **Parametre**       |                          **Değer**                           | **Anlamı**                                                  |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**   |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz.<br /> |
|   **Ait Olduğu Oda**    | ![image-20231221233352230](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-268-b17c3e0e8049.png) | Önceden oluşturduğunuz odalardan birini seçip cihazı bu odaya bağlayabilirsiniz.<br />*Cihaz, bağlandığı odanın ürün listesinde görünür.* |
|       **Beni Bul**        | ![EB Find me-1](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20240109095935738.png) | Birçok cihaz arasından bu cihazı bulmanızı sağlar.<br />Etkinleştirdiğinizde cihazın göstergesi yeşil yanıp söner ve cihazı hızla bulabilirsiniz. |
| **Sinyal Gücü Testi** | ![EN SS Test](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-283-8ccd8d84ad05.png) | Kurulum yerini seçmek için Panik Butonu ile Hub arasındaki sinyal gücünü test edin. |
| **Alarmı iptal et** | ![Cancel](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-284-08b5dedf1db5.png) | **Kapalı** — Alarm iptalini devre dışı bırakır.<br /> **Çift basma** — 1 saniye içinde iki kez basın.<br /> **Uzun basma** — 2 saniyeden uzun süre basılı tutun.<br />|
|  **Sessiz panik alarmı**  |                           AÇIK / KAPALI                           | Etkinleştirildiğinde panik alarmı tetiklenir ancak bağlı siren ses çıkarmaz. |
|    **Cihazı Devre Dışı Bırak**    |                           AÇIK / KAPALI                           | Etkinleştirildiğinde Panik Butonu devre dışı kalır.             |
| **Ana Sayfada Göster**  |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür.     |
|      **Kullanıcı Kılavuzu**      |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun.      |
|    **Cihazı Sil**     |                              /                               | Cihazı Hub’dan silin.                       |

<br />

### 4.6 Sıcaklık ve Nem Sensörü

[Sıcaklık ve Nem Sensörü](https://www.roombanker.com/products/temperature-humidity-monitor/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/environmental-monitoring-sensor/temperature-humidity-monitor/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/environmental-monitoring-sensor/temperature-humidity-monitor/quick-start-guide) bağlantılarına dokunun.

#### 4.6.1 Görünüm

![image-20231222104606504](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-285-c09213ae19d0.png)

| **Görünüm**  | **Açıklama**                                              |
| --------------- | ------------------------------------------------------------ |
| Kayıt düğmesi | Eşleştirme moduna geçmek için 5 saniye basılı tutun.<br />*Sıcaklık ve Nem Sensörünü Hub’a eklemek için kullanılır.* |
| Pil simgesi    | Sıcaklık ve Nem Sensörünün pil seviyesini gösterir. |
| Sinyal simgesi     | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| Sıcaklık     | Kurulum yerindeki sıcaklığı gösterir.             |
| Nem        | Kurulum yerindeki nemi gösterir.                |
| Askı deliği    | Sıcaklık ve Nem Sensörünü duvara asmak için kullanılır.   |
| Pil kapağı   | Kaydırarak açın ve AA pilleri değiştirin.                  |

#### 4.6.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-286-ebb228ee2d9a.png" width="200" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|  **Pil Durumu**   | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Cihazın pil seviyesini gösterir.<br />*Pil seviyesi düşükse simge kırmızıya döner ve uygulamada arıza bildirimi alırsınız.* |

#### 4.6.3 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-287-20040a8dc6e9.png" width="250" />
</div>


|      **Parametre**       |                          **Değer**                           | **Anlamı**                                                  |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**   |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz.<br /> |
|       **Oda Ekle**       | ![image-20231221233352230](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-268-b17c3e0e8049.png) | Önceden oluşturduğunuz odalardan birini seçip cihazı bu odaya bağlayabilirsiniz.<br />*Cihaz, bağlandığı odanın ürün listesinde görünür.* |
|         **℃/℉**          | ![企业微信截图_1715933927967](https://dusunprj.oss-us-west-1.aliyuncs.com/%E4%BC%81%E4%B8%9A%E5%BE%AE%E4%BF%A1%E6%88%AA%E5%9B%BE_1715933927967.png) | Celsius ve Fahrenheit gösterimleri arasında geçiş yapar. |
|       **Beni Bul**        | ![image-20231222105302699](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231222105302699.png) | Birçok cihaz arasından Sıcaklık ve Nem Sensörünü bulmanızı sağlar. |
| **Sinyal Gücü Testi** | ![image-20231222105319971](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-290-0738a67f7fe3.png) | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer. |
| **Ana Sayfada Göster**  |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|      **Kullanıcı Kılavuzu**      |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun. |
|    **Cihazı Sil**     |                              /                               | Cihazı Hub’dan silin.       |

<br />

#### 4.6.4 Temel özellikler

Sıcaklık ve nem verilerini dört farklı zaman aralığında görüntüleyebilirsiniz — günlük, haftalık, aylık ve yıllık.
<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-291-4004cbf1da4d.png" width="250" />
</div>

### 4.7 Su Kaçağı Dedektörü

[Su Kaçağı Dedektörü](https://www.roombanker.com/products/water-leak-detector/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/environmental-monitoring-sensor/water-leak-detector/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/environmental-monitoring-sensor/water-leak-detector/quick-start-guide) bağlantılarına dokunun.

#### 4.7.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-292-8f0ed8c5aebf.png" width="600" />
</div>


|    **Görünüm**     | **Açıklama**                                              |
| :-------------------: | ------------------------------------------------------------ |
| **LED göstergesi** | Kırmızı / Turuncu / Yeşil<br />*Alarm, sinyal gücü ve Beni Bul durumlarını gösterir.* |
|  **Kayıt düğmesi**  | Cihazı Hub’a eklemek için 5 saniye basılı tutun.<br />*Kayıt düğmesi yalnızca cihazı yeniden eklemek veya başka bir Hub’a bağlamak için kullanılır.* |
|       **Prob**       | İki prob arasında kısa devre oluşup oluşmadığını kontrol ederek su kaçağını algılar. |
|  **Harici prob**   | Su kaçağı algılamak için isteğe bağlı ek bir algılama noktası sağlar. |

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — *Harici prob bağlandıktan sonra dahili veya harici probdan herhangi biri su kaçağı algıladığında dedektör alarm verir.*

#### 4.7.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-293-1fd361f42db8.png" width="250" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|    **Kurma Durumu**     |                       24 saat kurulu                        | Sistem kurulu olsun veya olmasın Su Kaçağı Dedektörü 7/24 algılama yapar. |
|   **Alarm Durumu**    |                        Normal / Alarm                        | Su Kaçağı Dedektörünün tetiklenip tetiklenmediğini gösterir.          |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|  **Pil Durumu**   | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Cihazın pil seviyesini gösterir.<br />*Pil seviyesi düşükse simge kırmızıya döner ve uygulamada arıza bildirimi alırsınız.* |

#### 4.7.3 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-294-aff7f17ba747.png" width="250" />
</div>


|      **Parametre**       |                          **Değer**                           | **Anlamı**                                                  |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**   |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz. |
|   **Ait Olduğu Oda**    | ![room](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-268-b17c3e0e8049.png) | Önceden oluşturduğunuz odalardan birini seçip cihazı bu odaya bağlayabilirsiniz. *Cihaz, bağlandığı odanın ürün listesinde görünür.* |
|       **Beni Bul**        | ![WL Find me](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/WL%20Find%20me.png) | Birçok cihaz arasından bu cihazı bulmanızı sağlar. Etkinleştirdiğinizde cihazın göstergesi yeşil yanıp söner ve cihazı hızla bulabilirsiniz. |
| **Sinyal Gücü Testi** | ![WL SS](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-296-23bf584ca0b2.png) | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer. Etkinleştirdiğinizde sinyal gücünü cihaz göstergesinden ve uygulamadaki geri bildirimden kontrol edebilirsiniz. |
|  **Kurulum Testi**   | ![WL Test](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/WL%20Test.png) | Su Kaçağı Dedektörünün doğru kurulup kurulmadığını sınar. Bu işlevi açıp su kaçağını taklit ederek dedektörün kaçağı algılayıp alarm verdiğini kontrol edebilirsiniz. Algılama başarılıysa gösterge kırmızı yanıp söner. |
|    **Cihazı Devre Dışı Bırak**    |                           AÇIK / KAPALI                           | Bu seçenek açıksa cihazın alarm ve arıza bilgileri artık Hub’a ve uygulamaya iletilmez. *Cihazı yalnızca arızalıysa devre dışı bırakmanız önerilir. Bu işlevi açmadan önce cihazın tehlikeyi algılamaması ve alarm vermemesi durumunda oluşabilecek yaralanma veya maddi hasar riskini anladığınızdan emin olun.* |
| **Ana Sayfada Göster**  |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|      **Kullanıcı Kılavuzu**      |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun. |
|    **Cihazı Sil**     |                              /                               | Cihazı Hub’dan silin.                |

<br />

### 4.8 Duman Dedektörü

[Duman Dedektörü](https://www.roombanker.com/products/smoke-detector/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/environmental-monitoring-sensor/smoke-sensor/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/environmental-monitoring-sensor/smoke-sensor/quick-start-guide) bağlantılarına dokunun.

#### 4.8.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-298-9b1063d56b6f.png" width="500" />
</div>


|         **Görünüm**          | **Açıklama**                                              |
| :-----------------------------: | ------------------------------------------------------------ |
| **Susturma / Otomatik test düğmesi** | Duman Dedektörünü Hub’a eklemek için 5 saniye basılı tutun.<br />Otomatik test için 5 saniyeden kısa süre basılı tutun. |
|      **Durum göstergesi**       | Kırmızı / Yeşil<br />*Alarm ve otomatik test durumunu gösterir.* |
|       **Hizalama işareti**        | Cihazın doğru takıldığını kontrol etmeye yarar.<br />*Cihaz ve montaj tabanındaki yarım daireler tam bir daire oluşturuyorsa cihaz doğru takılmıştır.* |
|      **Montaj tabanı**      | Vida veya 3M yapışkan bantla tavana takılabilir.   |

#### 4.8.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-299-fca1b87e8897.png" width="250" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|    **Kurma Durumu**     |                       24 saat kurulu                        | Sistem kurulu olsun veya olmasın Duman Dedektörü 7/24 algılama yapar. |
|   **Alarm Durumu**    |                        Normal / Alarm                        | Duman Dedektörünün alarm algılayıp algılamadığını gösterir.          |
|    **Kapak durumu**     |                      Normal / Tetiklendi                      | Cihaz kapağının açık olup olmadığını gösterir.      |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|  **Pil Durumu**   | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Cihazın pil seviyesini gösterir.<br />*Pil seviyesi düşükse simge kırmızıya döner ve uygulamada arıza bildirimi alırsınız.* |

#### 4.8.3 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

|      **Parametre**      |                          **Değer**                           | **Anlamı**                                                  |
| :---------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**  |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz. |
|   **Ait Olduğu Oda**   | ![room](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-268-b17c3e0e8049.png) | Önceden oluşturduğunuz odalardan birini seçip cihazı bu odaya bağlayabilirsiniz.<br />*Cihaz, bağlandığı odanın ürün listesinde görünür.* |
|   **Cihazı Devre Dışı Bırak**    |                           AÇIK / KAPALI                           | Bu seçenek açıksa cihazın alarm ve arıza bilgileri artık Hub’a ve uygulamaya iletilmez.<br />*Cihazı yalnızca arızalıysa devre dışı bırakmanız önerilir. Bu işlevi açmadan önce cihazın tehlikeyi algılamaması ve alarm vermemesi durumunda oluşabilecek yaralanma veya maddi hasar riskini anladığınızdan emin olun.* |
| **Ana Sayfada Göster** |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|     **Kullanıcı Kılavuzu**      |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun.    |
|    **Cihazı Sil**    |                              /                               | Cihazı Hub’dan silin.                     |

#### 4.8.4 Test

Duman algılandığında dahili sesli uyarıcı çalar ve gösterge yanıp söner. Dedektör Hub’a bağlıysa sirenleri de hemen tetikleyebilir. Hub, uygulama, SMS veya telefon araması gibi yollarla uzak cihazlara alarm bildirimi gönderir.

| **Olay**                                               | **Gösterge tepkisi**                          | **Sesli uyarıcı tepkisi**   |
| ------------------------------------------------------- | ----------------------------------------------- | --------------------- |
| **Alarm tetiklendi**                                  | Kırmızı gösterge yanıp söner.                           | Sesli uyarı verilir.          |
| **Normal çalışma**                                       | 50 saniyede bir yanıp söner.                   | /                     |
| **Pil seviyesi düşük**                                | Sarı gösterge 40 saniyede bir yanıp söner. | Kısa bir uyarı sesi duyulur.  |
| **Otomatik test ve alarm simülasyonu**            | Kırmızı gösterge yanıp söner.                          | 4 kez uyarı sesi duyulur. |
| **Kayıt modu** (cihazı Hub’a bağlamak için) | Yeşil gösterge yanıp söner.                        | /                     |

**Alarm testi**

`Susturma/Otomatik test` düğmesine bir kez basın. Duman Dedektörü otomatik test moduna geçer, gösterge kırmızı yanıp söner ve dahili sesli uyarıcı 4 kez çalar.

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231222111925015.png" width="300" />
</div>


Alarm tetiklendiğinde dedektörü susturmak için Susturma/Otomatik test düğmesine de basabilirsiniz.

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — *Dedektör 90 saniye sessiz kalır. Bu sürede sesli veya görsel alarm vermez. 90 saniye sonra algılama durumuna döner.*

> ![caution](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/caution.png) **Dikkat** — Yangın durumunda derhâl itfaiyeyi aramak veya yangın söndürücü kullanarak yangını söndürmek gibi uygun önlemler alın. 

> ![Danger](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Danger.png) **Tehlike** — Yangın alarmını dikkate almamak maddi hasara, yaralanmaya ve hatta ölüme yol açabilir. Dedektörü susturmadan önce yangın olmadığından emin olun.

<br />

### 4.9 İç Mekan Sireni

[İç Mekan Sireni](https://www.roombanker.com/products/indoor-siren/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/alarm-siren/indoor-siren/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/alarm-siren/indoor-siren/quick-start-guide) bağlantılarına dokunun.

#### 4.9.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-303-95e66d6d743d.png" width="700" />
</div>


| **Görünüm**               | **Açıklama**                                              |
| ---------------------------- | ------------------------------------------------------------ |
| **Hoparlör deliği**             | Sesli uyarıcının hoparlörüdür.                                      |
| **Gösterge halkası**         | Kırmızı / Turuncu / Yeşil<br />*Alarm, sinyal gücü ve Beni Bul durumlarını gösterir.* |
| **Güç girişi**          | İç Mekan Sirenine adaptörle güç sağlar.                 |
| **Kayıt düğmesi**          | Cihazı Hub’a eklemek için 5 saniye basılı tutun.<br />*Kayıt düğmesi yalnızca cihazı yeniden eklemek veya başka bir Hub’a bağlamak için kullanılır.* |
| **Kurcalama anahtarı**            | Kapaktaki kurcalama alarmını algılar.           |
| **Ses ayar düğmesi** | Ses düzeyini elle ayarlar.<br />*85 / 95 / 105 dB seçenekleri arasında geçiş yapar.* |

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — Sirenin her zaman zamanında tepki vermesi için adaptörü sürekli bağlı tutarak İç Mekan Sirenini şarj etmeniz önerilir.

#### 4.9.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-304-81b00a5074d3.png" width="300" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|    **Kapak durumu**     |                      Normal / Tetiklendi                      | Cihaz kapağının açık olup olmadığını gösterir.        |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|  **Pil Durumu**   | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Cihazın pil seviyesini gösterir.<br />*Pil seviyesi düşükse simge kırmızıya döner ve uygulamada arıza bildirimi alırsınız.* |

#### 4.9.3 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-305-e4123e2a671e.png" width="250" />
</div>


|      **Parametre**       |                          **Değer**                           | **Açıklama**                                              |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**   |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz.<br /> |
|   **Ait Olduğu Oda**    | ![image-20231222113612270](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-306-9a6848ed9fde.png) | Önceden oluşturduğunuz odalardan birini seçip cihazı bu odaya bağlayabilirsiniz.<br />*Cihaz, bağlandığı odanın ürün listesinde görünür.* |
|  **Sireni tetikleyen odalar**  | ![image-20231222113626888](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-307-3c640eedf758.png) | Siren, alarmları veya diğer olayları ses ve yanıp sönen ışıkla bildirmek üzere bir veya daha fazla odaya bağlanabilir. |
|    **Alarm ayarları**    | ![image-20231222113634913](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-308-8f1f9a303941.png) | **Sesli uyarıcı**<br /> 1. Sesli uyarıcıyı açıp kapatabilir ve üç alarm ses düzeyinden birini seçebilirsiniz — Yüksek (105 dB) / Orta (95 dB) / Düşük (85 dB).<br /> 2. Sesli uyarı için bir veya daha fazla tetikleyici seçebilirsiniz.<br />*Şu olaylar gerçekleştiğinde alarm sesi duyulur.*<br /><br />**Alarm ışığı**<br /> 1. Alarm ışığını elle açıp kapatabilirsiniz.<br /> 2. Alarm ışığı için bir veya daha fazla tetikleyici seçebilirsiniz.<br />*Şu olaylar gerçekleştiğinde sirenin ışığı yanıp söner.*<br /><br />**Alarm süresi** — Sirenin alarm süresini 1 saniye ile 15 dakika arasında ayarlayabilirsiniz.<br />*Varsayılan süre 90 saniyedir.* |
|     **Ses Testi**      |                              /                               | Geçerli ses düzeyinin ihtiyaçlarınızı karşılayıp karşılamadığını kontrol edebilirsiniz. |
|       **Beni Bul**        | ![image-20231222113651394](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231222113651394.png) | Birçok cihaz arasından bu cihazı bulmanızı sağlar. Etkinleştirdiğinizde cihazın göstergesi yeşil yanıp söner ve cihazı hızla bulabilirsiniz. |
| **Sinyal Gücü Testi** | ![image-20231222113702028](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-310-beec268fcb84.png) | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer. Etkinleştirdiğinizde sinyal gücünü cihaz göstergesinden ve uygulamadaki geri bildirimden kontrol edebilirsiniz. |
|    **Cihazı Devre Dışı Bırak**    |                           AÇIK / KAPALI                           | Bu seçenek açıksa cihazın alarm ve arıza bilgileri artık Hub’a ve uygulamaya iletilmez.<br />*Cihazı yalnızca arızalıysa devre dışı bırakmanız önerilir. Bu işlevi açmadan önce cihazın tehlikeyi algılamaması ve alarm vermemesi durumunda oluşabilecek yaralanma veya maddi hasar riskini anladığınızdan emin olun.* |
| **Ana Sayfada Göster**  |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|      **Kullanıcı Kılavuzu**      |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun.      |

<br />

### 4.10 Dış Mekan Sireni

[Dış Mekan Sireni](https://www.roombanker.com/products/outdoor-siren/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/alarm-siren/outdoor-siren/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/alarm-siren/outdoor-siren/quick-start-guide) bağlantılarına dokunun.

#### 4.10.1 Görünüm

![image-20231222113846452](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-311-f1479882eff9.png)

|     **Görünüm**      | **Açıklama**                                              |
| :---------------------: | ------------------------------------------------------------ |
|     **Güneş paneli**     | Dahili lityum pili şarj eder.       |
|      **Gösterge**      | Alarm ve diğer olayları bildiren 3 LED göstergesi vardır.         |
|      **Işık kapağı**      | *Siparişte üç renk seçeneği sunulur (Kırmızı / Mavi / Turuncu).* |
|   **Kayıt düğmesi**   | Cihazı Hub’a eklemek için 5 saniye basılı tutun.<br />*Kayıt düğmesi yalnızca cihazı yeniden eklemek veya başka bir Hub’a bağlamak için kullanılır.* |
| **Güç düğmesi** | Dış Mekan Sirenini elle açıp kapatır.              |
|  **12 V güç kaynağı**   | Gerektiğinde 12 V DC güç kaynağını bağlamak için kullanılır. |
|    **Kurcalama düğmesi**    | Kapaktaki kurcalama alarmını algılar.           |

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — *Uzun süreli koruma için Dış Mekan Sirenini güneş alan bir yere kurmanız önerilir. Böylece güneş paneli dahili lityum pili aralıklarla şarj edebilir.*

#### 4.10.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-312-cf75ddec17a5.png" width="250" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|    **Güneş paneli**    | ![charging](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/charging.png) / ![uncharge](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/uncharge.png) | Güneş panelinin şarj durumunu gösterir.<br />![charging](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/charging.png) - Şarj oluyor<br />![uncharge](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/uncharge.png) - Şarj olmuyor. |
|    **Kapak durumu**     |                      Normal / Tetiklendi                      | Cihaz kapağının açık olup olmadığını gösterir.       |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|  **Pil Durumu**   | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Cihazın pil seviyesini gösterir.<br />*Pil seviyesi düşükse simge kırmızıya döner ve uygulamada arıza bildirimi alırsınız.* |

#### 4.10.3 Ayarlar



<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-314-d9fffd784a43.png" width="250" />
</div>





|      **Parametre**       |                          **Değer**                           | **Açıklama**                                              |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**   |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz. |
|      **Oda Ekle**       | ![](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-306-9a6848ed9fde.png) | Önceden oluşturduğunuz odalardan birini seçip cihazı bu odaya bağlayabilirsiniz. *Cihaz, bağlandığı odanın ürün listesinde görünür.* |
|  **Sireni tetikleyen odalar**  | ![](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-307-3c640eedf758.png) | Siren, alarmları veya diğer olayları ses ve yanıp sönen ışıkla bildirmek üzere bir veya daha fazla odaya bağlanabilir. |
|    **Alarm ayarları**    | ![](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-315-06f9d9e58b05.png) | **Sesli uyarıcı**<br /> 1. Sesli uyarıcıyı açıp kapatabilir ve üç alarm ses düzeyinden birini seçebilirsiniz — Yüksek (105 dB) / Orta (95 dB) / Düşük (85 dB).<br /> 2. Sesli uyarı için bir veya daha fazla tetikleyici seçebilirsiniz.<br />*Şu olaylar gerçekleştiğinde alarm sesi duyulur.*<br /><br />**Alarm ışığı**<br /> 1. Alarm ışığını elle açıp kapatabilirsiniz.<br /> 2. Alarm ışığı için bir veya daha fazla tetikleyici seçebilirsiniz.<br />*Şu olaylar gerçekleştiğinde sirenin ışığı yanıp söner.*<br /><br />**Alarm süresi**<br />Sirenin alarm süresini 1 saniye ile 15 dakika arasında ayarlayabilirsiniz.<br />*Varsayılan süre 90 saniyedir.*<br /><br />**Çalışma göstergesi**<br />Etkinleştirildiğinde Dış Mekan Sireninin LED göstergesi belirlenen kurallara göre yanıp sönerek sistemin kurulu olduğunu bildirir. |
|     **Ses Testi**      |                              /                               | Geçerli ses düzeyinin ihtiyaçlarınızı karşılayıp karşılamadığını kontrol edebilirsiniz. |
|       **Beni Bul**        | ![image-20231222114844938](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231222114844938.png) | Birçok cihaz arasından bu cihazı bulmanızı sağlar. Etkinleştirdiğinizde cihazın göstergesi yeşil yanıp söner ve cihazı hızla bulabilirsiniz. |
| **Sinyal Gücü Testi** | ![image-20231222114856029](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-317-f34be9944102.png) | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer.<br />Etkinleştirdiğinizde sinyal gücünü cihaz göstergesinden ve uygulamadaki geri bildirimden kontrol edebilirsiniz. |
|    **Cihazı Devre Dışı Bırak**    |                           AÇIK / KAPALI                           | Bu seçenek açıksa cihazın alarm ve arıza bilgileri artık Hub’a ve uygulamaya iletilmez.<br />*Cihazı yalnızca arızalıysa devre dışı bırakmanız önerilir. Bu işlevi açmadan önce cihazın tehlikeyi algılamaması ve alarm vermemesi durumunda oluşabilecek yaralanma veya maddi hasar riskini anladığınızdan emin olun.* |
| **Ana Sayfada Göster**  |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|      **Kullanıcı Kılavuzu**      |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun.      |

<br />

### 4.11 Tuş Takımı

[Tuş Takımı](https://www.roombanker.com/products/alarm-keypad/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/control-device/keypad/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/control-device/keypad/quick-start-guide) bağlantılarına dokunun.

#### 4.11.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-318-071ccecdf2f7.png" width="400" />
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-319-09292279d5ab.png" width="400" />
</div>


| **Görünüm**                  | **Açıklama**                                              |
| ------------------------------- | ------------------------------------------------------------ |
| **Arıza göstergesi**             | Kırmızı gösterge sistem arızasını bildirir.<br />*Sistemde arıza olduğunda yanar.* |
| **Sinyal göstergesi**            | Kırmızı / Turuncu / Yeşil<br />Sinyal gücünü ve Beni Bul durumunu gösterir. |
| **Alarm göstergesi**             | Kırmızı<br />Sistemde alarm olduğunda yanıp söner. |
| **Kurma / Alarm Pasif göstergesi**        | Mavi / Yeşil<br />Sistem kurulduğunda mavi gösterge yanar. |
| **Rakam tuşları**                 | Rakam tuşları (0–9) günlük işlemlerde PIN kodunu girmek için kullanılır. |
| **Temizleme tuşu**                   | Girdiğiniz kodu silerek yeni bir işlem başlatmanızı sağlar. |
| **Özel tuş**                  | Önceden ayarlayıp bağladığınız işlevi tetiklemek için basın. |
| **Ev ici Kur** (Evde kurma tuşu)                | Sistemi Evde modunda kurar.                                 |
| **Alarm Aktif** (Dışarıda kurma tuşu)                | Sistemi Dışarıda modunda kurar.                                 |
| **Alarm Pasif Tuşu** (Devreden çıkarma)                  | Sistemi devreden çıkarır.<br />*Sistemi devreden çıkarmak için PIN kodunu girmeniz gerekir.* |
| **Güç düğmesi** | Tuş Takımını elle açıp kapatır.                     |
| **Kayıt düğmesi**             | Cihazı Hub’a eklemek için 5 saniye basılı tutun.<br />*Kayıt düğmesi yalnızca cihazı yeniden eklemek veya başka bir Hub’a bağlamak için kullanılır.* |
| **Kurcalama anahtarı**               | Kapaktaki kurcalama alarmını algılar.           |

#### 4.11.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-320-8484538dcb03.png" width="250" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|   **Alarm Durumu**    |                        Normal / Alarm                        | Bağlı odalarda alarm tetiklenip tetiklenmediğini gösterir.     |
|    **Kapak durumu**     |                      Normal / Tetiklendi                      | Cihaz kapağının açık olup olmadığını gösterir.              |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir.    |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|  **Pil Durumu**   | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Cihazın pil seviyesini gösterir.<br />*Pil seviyesi düşükse simge kırmızıya döner ve uygulamada arıza bildirimi alırsınız.* |

#### 4.11.3 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-321-f97d9341028a.png" width="200" />
</div>


|        **Parametre**         |                          **Değer**                           | **Anlamı**                                                  |
| :--------------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|    **Temel Bilgiler**     |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz.<br /> |
|        **Oda Ekle**         | ![image-20231222120855973](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-322-857ac0429a58.png) | Önceden oluşturduğunuz odalardan birini seçip cihazı bu odaya bağlayabilirsiniz.<br />*Cihaz, bağlandığı odanın ürün listesinde görünür.* |
|    **Tuş takımı kontrol edebilir**    | ![image-20231222120904615](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-323-42a7caee232b.png) | Bu Tuş Takımıyla kontrol etmek istediğiniz bir veya daha fazla odayı seçin. |
|         **PIN kodu**         | ![image-20231222120915362](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-324-b17804fc7cce.png) | Sistemi kontrol etmek için bir PIN kodu belirleyebilirsiniz.<br />*PIN kodu altı rakamdan oluşur. İlk iki rakam sistemin atadığı sabit kimlik numarasıdır. Son dört rakamı siz belirlersiniz.* |
| **PIN kodu olmadan kurma**  |                           AÇIK / KAPALI                           | Bu seçenek açıksa önceden PIN kodu girmeden Tuş Takımındaki [ ![Arm Stay](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Arm%20Stay.png) ] veya [ ![Arm Away](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Arm%20Away.png) ] tuşuna basarak sistemi doğrudan kurabilirsiniz. |
|       **Alarm Düğmesi**       | ![image-20231222120930028](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-327-6c3bf2e034cb.png) | **Alarm Düğmesi** açıksa ilgili rakam tuşunu 3 saniye basılı tutarak elle alarm verebilirsiniz.<br />**1 tuşu** (Yangın alarmı) / **2 tuşu** (Panik alarmı) / **3 tuşu** (Tıbbi alarm)<br /><br />Sessiz panik ve tıbbi alarm seçeneklerini ayrı ayrı açabilirsiniz.<br />**Sessiz panik alarmı** veya **Sessiz tıbbi alarm** açıksa ilgili alarm tetiklendiğinde sesli veya ışıklı uyarı verilmez. Uzak cihazlara uygulama, SMS veya telefon araması yoluyla yine de bildirim gönderilebilir. |
|       **Tuş Takımı kilidi**        | ![image-20231222121004302](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-328-be05edd39f53.png) | Kilidin hangi koşulda etkinleşeceğini belirleyebilirsiniz.<br />Birden fazla hatalı şifre girişinden sonra kilitlenen Tuş Takımının kilidini Süper Yönetici veya Yönetici uygulamadan açabilir. |
|          **Sesli uyarıcı**          |                           AÇIK / KAPALI                           | İşlemin başarılı olup olmadığını sesle bildirir ve alarm tetiklendiğinde uyarı verir. Tuş Takımının sesli uyarıcısını buradan açıp kapatabilirsiniz. |
|           Beni Bul            | ![image-20231222121013050](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231222121013050.png) | Birçok cihaz arasından Tuş Takımını bulmanızı sağlar. Etkinleştirildiğinde sinyal göstergesi yeşil yanıp söner. |
|   **Sinyal Gücü Testi**   | ![image-20231222121022109](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-330-3fce8f5e1d36.png) | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer. Etkinleştirdiğinizde sinyal gücünü cihaz göstergesinden ve uygulamadaki geri bildirimden kontrol edebilirsiniz. |
| **Özel Buton Ayarları** | ![image-20231222121030786](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-331-ba86083c41e9.png) | Yapılandırdıktan sonra Tuş Takımındaki **I** tuşuna basarak bağladığınız olayı tetikleyebilirsiniz.<br />***Otomasyon** ile ilişkilendirmek için önceden en az bir özel sahne yapılandırın.<br />Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|   **Ana Sayfada Göster**    |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|        **Kullanıcı Kılavuzu**        |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun.            |
|      **Cihazı Sil**       |                              /                               | Cihazı Hub’dan silin.                             |

#### 4.11.4 Kullanım

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — *Aşağıdaki işlemlerde PIN kodu gerekiyorsa 6 rakamın tamamını girin (ör. “01xxxx”).*

##### PIN koduyla kurma

- **Evde kurma** — `PIN kodu` + [ ![Arm Stay](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Arm%20Stay.png) ]
- **Dışarıda kurma** — `PIN kodu` + [ ![Arm Away](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Arm%20Away.png) ]

|               |                        **Başarılı**                        |                          **Başarısız**                          |
| :-----------: | :----------------------------------------------------------: | :----------------------------------------------------------: |
| **Gösterge** | ![Armed](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Armed.png)<br />Kurma / Devreden çıkarma göstergesi mavi yanar. | ![Non](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Non.png)<br />Kurma / Devreden çıkarma göstergesi sönüktür. |
|  **Sesli uyarıcı**   |                          Bir kez bip sesi duyulur.                          |                      Üç kez bip sesi duyulur.                       |

<br />

##### PIN kodu olmadan kurma

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/note.png)**Not** — Önce **PIN kodu olmadan kurma** işlevinin açık olduğundan emin olun.

- PIN kodu girmeden doğrudan kurmak için Tuş Takımında [ ![Arm Stay](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Arm%20Stay.png) ] veya [ ![Arm Away](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Arm%20Away.png) ] tuşuna basın.

|               |                        **Başarılı**                        |                          **Başarısız**                          |
| :-----------: | :----------------------------------------------------------: | :----------------------------------------------------------: |
| **Gösterge** | ![Armed](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Armed.png)<br />Kurma / Devreden çıkarma göstergesi mavi yanar. | ![Non](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Non.png)<br />Kurma / Devreden çıkarma göstergesi sönüktür. |
|  **Sesli uyarıcı**   |                          Bir kez bip sesi duyulur.                          |                      Üç kez bip sesi duyulur.                       |

<br />

##### Devreden çıkarma

- Sistemi devreden çıkarma — `PIN kodu` + [ ![disarm button](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/disarm%20button.png) ]

|               |                        **Başarılı**                        |                          **Başarısız**                          |
| :-----------: | :----------------------------------------------------------: | :----------------------------------------------------------: |
| **Gösterge** | ![disarm](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/disarm.png)<br />Kurma / Devreden çıkarma göstergesi iki kez yeşil yanıp söner. | ![Armed](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Armed.png)<br />Kurma / Devreden çıkarma göstergesi mavi yanmaya devam eder (sistem kurulu). |
|  **Sesli uyarıcı**   |                          Bir kez bip sesi duyulur.                          |                      Üç kez bip sesi duyulur.                       |

<br />

##### Sessiz zorlama alarmı

Bu işlev, örneğin bir hırsız sizi sistemi devreden çıkarmaya zorladığında korunmanız ve yardım almanız için tasarlanmıştır. Sistemi her zamanki gibi devreden çıkarırken dış terminallere gizlice alarm mesajı göndererek sessizce yardım isteyebilirsiniz.

**`Zorlama kodu`** = **`PIN kodu`** ± **1**. PIN kodunuzun yalnızca son rakamını değiştirin (±1).

Örneğin PIN kodunuz **011234** ise zorlama kodu olarak **011233** veya **011235** girebilirsiniz.



> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** 
>
> 1. Son rakam **0** ise **1** veya **9** yapabilirsiniz. Örnek — 01001**0** (PIN kodu) → 01001**1** veya 01001**9** (zorlama kodu).
> 2. Son rakam **9** ise **8** veya **0** yapabilirsiniz. Örnek — 02200**9** (PIN kodu) → 02200**0** veya 02200**8** (zorlama kodu).

- Zorlama koduyla devreden çıkarma — `Zorlama kodu` + [ ![disarm button](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/disarm%20button.png) ]

|               |                        **Başarılı**                        |                          **Başarısız**                          |
| :-----------: | :----------------------------------------------------------: | :----------------------------------------------------------: |
| **Gösterge** | ![disarm](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/disarm.png)<br />Kurma / Devreden çıkarma göstergesi iki kez yeşil yanıp söner. | ![Armed](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Armed.png)<br />Kurma / Devreden çıkarma göstergesi mavi yanmaya devam eder (sistem kurulu). |
|  **Sesli uyarıcı**   |                          Bir kez bip sesi duyulur.                          |                      Üç kez bip sesi duyulur.                       |

<br />

##### Alarm düğmesi

Acil bir durumda veya tehlike anında elle alarm verebilirsiniz. Sirenler 0,5 saniye içinde alarm türüne göre farklı seslerle uyarı vermeye başlar. Uzak cihazlara uygulama bildirimi, SMS, telefon araması gibi yollarla alarm iletilir.

- Yangın alarmı vermek için [ ![Fire alarm](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Fire%20alarm.png) ] tuşunu 3 saniye basılı tutun.

- Panik alarmı vermek için [ ![Panic](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Panic.png) ] tuşunu 3 saniye basılı tutun.

  > ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — ***Sessiz panik alarmı** açıksa sesli veya yanıp sönen ışıklı uyarı verilmez.*

- Tıbbi alarm vermek için [ ![Medical](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Medical.png) ] tuşunu 3 saniye basılı tutun.

  > ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — ***Sessiz tıbbi alarm** açıksa sesli veya yanıp sönen ışıklı uyarı verilmez.*

<br />

##### Özel tuş

- Özel işlev — PIN kodu + [ ![Custom](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Custom.png) ]

|            | **Başarılı** |    **Başarısız**     |
| :--------: | :------------: | :---------------: |
| **Sesli uyarıcı** |   Bir kez bip sesi duyulur.   | Üç kez bip sesi duyulur. |

<br />

### 4.12 Anahtarlık Kumandası

[Anahtarlık Kumandası](https://www.roombanker.com/products/keyfob-for-security-system/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/control-device/keyfob/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/control-device/keyfob/quick-start-guide) bağlantılarına dokunun.

#### 4.12.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-340-704760365db4.png" width="350" />
</div>


| **Görünüm**          | **Açıklama**                                              |
| ----------------------- | ------------------------------------------------------------ |
| **LED göstergesi**       | Kırmızı / Kırmızı<br />İşlemlerinizin sonucunu gösterir. |
| **Kurma düğmesi**          | Sistemi tek tuşla kurar.                        |
| **Alarm Pasif Tuşu** (Devreden çıkarma)       | Sistemi tek tuşla devreden çıkarır.                     |
| **Özel düğme Ⅰ / Ⅱ** | Önceden ayarlayıp bağladığınız işlevi tetiklemek için basın. |

#### 4.12.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-341-c59b2e748a43.png" width="250" />
</div>


| **Parametre**         | **Değer**               | **Anlamı**                                                  |
| --------------------- | ----------------------- | ------------------------------------------------------------ |
| İlişkili sahne      | 0 ~ 64                  | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
| İlişkili kullanıcı       | İlişkilendirilmemiş (varsayılan) | Anahtarlık Kumandasının bağlı olduğu kullanıcıyı gösterir.<br />*Sistemi kumandayla kontrol etmek için önce kumandayı belirli bir kullanıcıyla ilişkilendirin.* |
| **Ⅰ / Ⅱ** tuşu | Devre dışı (varsayılan)       | Yapılandırdıktan sonra kumandadaki özel düğmeye basarak ilişkilendirdiğiniz olayı tetikleyebilirsiniz.<br />**Otomasyon** ile ilişkilendirmek için önce en az bir özel sahne yapılandırın.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
| Pil durumu        |                         | Anahtarlık Kumandasının pil seviyesini gösterir.                           |

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — *Kumanda yalnızca Hub ile etkileşime geçtiğinde (örneğin bir düğmeye basıldığında) durum bilgisini gönderip güncellediğinden durum güncellemesi gecikebilir.* 

#### 4.12.3 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-342-c6c278dedc4b.png" width="250" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **Temel Bilgiler** |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz.<br /> |
|  **İlişkili kullanıcı**  |          Yerel kullanıcı / Uygulama kullanıcısı<br />(Kullanıcı tanımlı)           | Kumanda bir kullanıcıyla ilişkilendirildiğinde o kullanıcı verilen yetkiler kapsamında sistemi kumandayla yönetebilir.<br />*Bir kumanda yalnızca tek bir kullanıcıyla ilişkilendirilebilir. Ayrıntılar için [Bölüm 5. Kullanıcı yönetimi](#charter-5-user-management) bölümüne bakın.* |
|       Ⅰ / Ⅱ tuşu       | ![image-20231222132047970](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-343-ba86083c41e9.png) | Yapılandırdıktan sonra kumanda düğmelerine basarak ilişkilendirdiğiniz olayı tetikleyebilirsiniz.<br />**Otomasyon** ile ilişkilendirmek için önce en az bir özel sahne yapılandırın. Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın. |
|    **Kullanıcı Kılavuzu**     |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun.                      |

#### 4.12.4 Kullanım

##### Kumandayla Dışarıda modunda kurma

- [ ![Arm Away](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Arm%20Away.png) ] düğmesine basın.

##### Kumandayla devreden çıkarma

- [ ![disarm button](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/disarm%20button.png) ] düğmesine basın.

##### Kumandadaki özel düğme

- Önceden yapılandırdığınız sahneyi tetiklemek için [ **Ⅰ** ] veya [ **Ⅱ** ] düğmesine basın.



##### İşlem sonucu

|               |                          Başarılı                          |                            Başarısız                            |
| :-----------: | :----------------------------------------------------------: | :----------------------------------------------------------: |
| **Gösterge** | ![keyfob green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/keyfob%20green.png)<br />Yeşil gösterge iki kez yanıp söner. | ![keyfob red](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/keyfob%20red.png)<br />Kırmızı gösterge iki kez yanıp söner. |

<br />

### 4.13 Akıllı Röle

[Akıllı Röle](https://www.roombanker.com/products/smart-relay/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/automation-device/relay/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/automation-device/relay/quick-start-guide) bağlantılarına dokunun.

#### 4.13.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-346-35349a84cb49.png" width="600" />
</div>


| **Görünüm**          | **Açıklama**                                              |
| ----------------------- | ------------------------------------------------------------ |
| **Sinyal göstergesi**    | Yanıp sönen yeşil / turuncu / kırmızı<br />*Sinyal gücünü ve Beni Bul durumunu gösterir.* |
| **Kayıt düğmesi**     | Cihazı Hub’a eklemek için 5 saniye basılı tutun.<br />*Kayıt düğmesi yalnızca cihazı yeniden eklemek veya başka bir Hub’a bağlamak için kullanılır.* |
| **Açık / Kapalı göstergesi**    | Açık — Mavi gösterge yanar.<br />Kapalı — Mavi gösterge söner.     |
| **Güç göstergesi**     | Rölenin güç bağlantısını gösterir.                  |
| **Güç düğmesi** | Röleyi elle açıp kapatır.                      |

#### 4.13.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-347-c0c55bca4fc4.png" width="300" />
</div>



|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0～64                             | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir.     |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|    **Röle modu**     |                 Anahtarlama modu / Darbe modu                  | Rölenin cihaz ayarlarında “Anahtarlama” veya “Darbe” modunu seçin. |
|     **Program**      | ![Timing](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Timing.png) | Ayarlanan saatte rölenin işlemi gerçekleştirmesini sağlar. |
|     **Geri sayım**     | ![Countdown](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Countdown.png) | Geri sayım sona erdiğinde röle işlemini tetikler. |

#### 4.13.3 Ayarlar

##### Temel ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-350-6cf6dbc593aa.png" width="300" />
</div>





|      **Parametre**       |                          **Değer**                           | **Anlamı**                                                  |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**   |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz.<br /> |
|       **Oda Ekle**       |                       Özel oda                        | Önceden oluşturduğunuz bir odayı seçip cihazı bağlayabilirsiniz.<br />*Cihaz o odanın çevre birimleri listesinde görünür.* |
|     **Çıkış modu**      |                 Anahtarlama modu / Darbe modu                  | “Anahtarlama” ve “Darbe” modlarının her biri için güç verildiğindeki varsayılan durumu belirleyin.<br />“Darbe” modunda darbe süresini ayarlayın. |
|       **Beni Bul**        | ![image-20231222134925325](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231222134925325.png) | Birçok cihaz arasından bu cihazı bulmanızı sağlar.<br />Etkinleştirdiğinizde cihazın göstergesi yeşil yanıp söner ve cihazı hızla bulabilirsiniz. |
| **Sinyal Gücü Testi** | ![image-20231222134941423](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-352-d167bfa9dfc7.png) | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer.<br />Etkinleştirdiğinizde sinyal gücünü cihaz göstergesinden ve uygulamadaki geri bildirimden kontrol edebilirsiniz. |
| **Ana Sayfada Göster**  |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|      **Kullanıcı Kılavuzu**      |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun.              |
|    **Cihazı Sil**     |                              /                               | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |

##### Program ayarı

1. adım — Ekleme sayfasına gitmek için “**Program** ![Timing](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Timing.png)” seçeneğine dokunun.

2. adım — Program yapılandırma sayfasına gitmek için sağ üstteki **+** simgesine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-353-44d4f5df45f1.png" width="300" />
</div>



- İşlemin yapılacağı saati ve haftanın hangi günlerinde tekrarlanacağını seçin.
- Yürütülecek işlem — Ayarlanan saatte rölenin yapmasını istediğiniz işlemi seçin.



##### Geri sayım ayarları

Ekleme sayfasına gitmek için “**Geri sayım** ![Countdown](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Countdown.png)” seçeneğine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-354-4b3d35750473.png" width="200" />
</div>


- İşlemin ne kadar süre sonra yapılacağını seçin.
- Yürütülecek işlem — Ayarlanan süre dolduğunda yapılmasını istediğiniz işlemi seçin.

### 4.14 Duvar Anahtarı

[Duvar Anahtarı](https://www.roombanker.com/products/wall-switch/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/automation-device/wall-switch/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/automation-device/wall-switch/quick-start-guide) bağlantılarına dokunun.

#### 4.14.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-355-86b7a27a504f.png" width="600" />
</div>


|     **Görünüm**      | **Açıklama**                                              |
| :---------------------: | ------------------------------------------------------------ |
|  **Sinyal göstergesi**   | Yeşil / Turuncu / Kırmızı<br />*Sinyal gücünü ve Beni Bul durumunu gösterir.* |
|  **Açık / Kapalı göstergesi**   | Açık — Mavi gösterge yanar.<br />Kapalı — Mavi gösterge söner.         |
|   **Güç göstergesi**   | Duvar Anahtarının güç durumunu gösterir.                 |
| **Güç düğmesi** | Duvar Anahtarını elle açıp kapatır.                |

> ![Danger](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Danger.png) **Tehlike** 
>
> - Duvar Anahtarını yalnızca yetkili bir elektrikçi veya montaj uzmanı kurmalıdır.
> - Bu cihaz çocukların bulunabileceği yerlerde kullanıma uygun değildir.



#### 4.14.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-356-824ad35a9ae6.png" width="200" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0～64                             | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|   **Açık/Kapalı**   | ![ON](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/ON.png) / ![Off](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Off.png) | Röleyi açıp kapatmak için düğmeye dokunun.              |
|      **Zamanlama**       | ![Timing](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Timing.png) | Ayarlanan saatte rölenin işlemi gerçekleştirmesini sağlar. |
|     **Geri sayım**     | ![Countdown](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Countdown.png) | Geri sayım sona erdiğinde röle işlemini tetikler. |
|    **Tüketim**    |                              /                               | Elektrik tüketimi ayrıntılarını gösterir.<br />*Daha fazla anlık bilgi için dokunun.* |
|    **Mod**           |                 Anahtarlama modu / Darbe modu                  | Duvar Anahtarının cihaz ayarlarında “Anahtarlama” veya “Darbe” modunu seçin. |

#### 4.14.3 Ayarlar

##### Temel ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-359-0821bdda15b4.png" width="200" />
</div>


|       **Parametre**        |                         **Ayarlar**                          | **Anlamı**                                                  |
| :------------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|   **Temel Bilgiler**    |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz.<br /> |
|    **Ait Olduğu Oda**     |                       Özel oda                        | Önceden oluşturduğunuz bir odayı seçip cihazı bağlayabilirsiniz.<br />*Cihaz o odanın çevre birimleri listesinde görünür.* |
| **Güç geldiğindeki varsayılan durum** |                    Açık / Kapalı / Son durum                    | Elektrik geri geldiğinde cihazın durumunu seçebilirsiniz.<br />Kapalı — Cihaz kapalı kalır.<br />Açık — Cihaz açılır.<br />Son durum — Cihaz kesintiden önceki durumuna döner. |
|   **Tüketim uyarısı**    |                              /                               | Günlük, haftalık veya aylık tüketim eşiği belirleyebilirsiniz. Bu değere ulaşıldığında veya değer aşıldığında uyarı alırsınız. |
|        **Beni Bul**         | ![image-20231222140332787](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231222140332787.png) | Birçok cihaz arasından bu cihazı bulmanızı sağlar.<br />Etkinleştirdiğinizde cihazın göstergesi yeşil yanıp söner ve cihazı hızla bulabilirsiniz. |
|  **Sinyal Gücü Testi**  | ![image-20231222140339899](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-361-4036e05985a3.png) | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer.<br />Etkinleştirdiğinizde sinyal gücünü cihaz göstergesinden ve uygulamadaki geri bildirimden kontrol edebilirsiniz. |
|  **Ana Sayfada Göster**   |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|       **Kullanıcı Kılavuzu**       |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun.        |
|     **Cihazı Sil**      |                              /                               | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|     **Çıkış modu**        |                 Anahtarlama modu / Darbe modu                  | “Anahtarlama” ve “Darbe” modlarının her biri için güç verildiğindeki varsayılan durumu belirleyin.<br />“Darbe” modunda darbe süresini ayarlayın. |


##### Zamanlama ayarları

1. adım — Ekleme sayfasına gitmek için “**Zamanlama** ![Timing](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Timing.png)” seçeneğine dokunun.

2. adım — Zamanlama yapılandırma sayfasına gitmek için sağ üstteki **+** simgesine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-362-305dc90a0870.png" width="200" />
</div>


- İşlemin yapılacağı saati ve haftanın hangi günlerinde tekrarlanacağını seçin.
- Yürütülecek işlem — Ayarlanan saatte rölenin yapmasını istediğiniz işlemi seçin.



##### Geri sayım ayarları

Ekleme sayfasına gitmek için “**Geri sayım** ![Countdown](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Countdown.png)” seçeneğine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-354-4b3d35750473.png" width="200" />
</div>


- İşlemin ne kadar süre sonra yapılacağını seçin.
- Yürütülecek işlem — Ayarlanan süre dolduğunda yapılmasını istediğiniz işlemi seçin.



##### Tüketim önizlemesi

Anlık güç, akım ve gerilim dâhil gerçek zamanlı elektrik verilerini kontrol edin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-363-4d739ec47b2c.png" width="300" />
</div>


Günlük, haftalık, aylık ve yıllık elektrik tüketimi eğilimleri gösterilir.

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231222140753803.png" width="150" />
</div>


> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — Tüketim verilerinin güncellenmesi birkaç dakika gecikir.

<br />

### 4.15 Akıllı Priz

> **Not** — Türkiye pazarında yalnızca EU tipi akıllı priz satışa sunulmaktadır. UK ve US modelleri genel ürün bilgisi amacıyla bu kılavuzda yer almaktadır.

[Akıllı Priz](https://www.roombanker.com/products/smart-plug/) hakkında ayrıntılı bilgi için teknik özelliklere ([EU](/tr/automation-device/smart-plug-eu/specification)) ve hızlı başlangıç kılavuzlarına ([EU](/tr/automation-device/smart-plug-eu/quick-start-guide)) bakın.

#### 4.15.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-365-28d3e5c54a60.png" width="700" />
</div>


|    **Görünüm**    | **Açıklama**                                          |
| :------------------: | -------------------------------------------------------- |
| **Açık / Kapalı göstergesi** | Açık — Mavi gösterge yanar.<br />Kapalı — Mavi gösterge söner. |

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — Üç model mevcuttur (UK / US / EU standart fiş). Aşağıdaki görseller ve örneklerde tek bir model kullanılmıştır. İhtiyacınıza uygun modeli seçebilirsiniz.

#### 4.15.2 Durum

|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0～64                             | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|   **Açık/Kapalı**   | ![ON](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/ON.png) / ![Off](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Off.png) | Röleyi açıp kapatmak için düğmeye dokunun.              |
|      **Zamanlama**       | ![Timing](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Timing.png) | Ayarlanan saatte rölenin işlemi gerçekleştirmesini sağlar. |
|     **Geri sayım**     | ![Countdown](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Countdown.png) | Geri sayım sona erdiğinde röle işlemini tetikler. |
|    **Tüketim**    |                              /                               | Elektrik tüketimi ayrıntılarını gösterir.<br />*Daha fazla anlık bilgi için dokunun.* |
|    **Çocuk kilidi**     |                              /                               | Çocuk kilidi açıkken tuşlarla kontrol devre dışı kalır. Prizi yalnızca uygulamadan kontrol edebilirsiniz.<br />*Kilidi açmak için 5 saniye içinde 4 kez basın.* |

#### 4.15.3 Ayarlar

##### Temel ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-366-ba25d15ae6c8.png" width="200" />
</div>


|       **Parametre**        |                         **Ayarlar**                          | **Anlamı**                                                  |
| :------------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|   **Temel Bilgiler**    |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz. |
|    **Ait Olduğu Oda**     |                       Özel oda                        | Önceden oluşturduğunuz bir odayı seçip cihazı bağlayabilirsiniz.<br />*Cihaz o odanın çevre birimleri listesinde görünür.* |
| **Güç geldiğindeki varsayılan durum** |                    Açık / Kapalı / Son durum                    | Elektrik geri geldiğinde cihazın durumunu seçebilirsiniz.<br />Kapalı — Cihaz kapalı kalır.<br />Açık — Cihaz açılır.<br />Son durum — Cihaz kesintiden önceki durumuna döner. |
|   **Tüketim uyarısı**    |                              /                               | Günlük, haftalık veya aylık tüketim eşiği belirleyebilirsiniz. Bu değere ulaşıldığında veya değer aşıldığında uyarı alırsınız. |
|  **Sinyal Gücü Testi**  | ![image-20231222142013019](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-367-9652a44df331.png) | Akıllı Priz ile Hub arasındaki sinyal gücünü bulunduğunuz yerde kontrol eder. İşlevi açıp uygulamadaki geri bildirime bakarak sinyal gücünü görebilirsiniz. |
|  **Ana Sayfada Göster**   |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|       **Kullanıcı Kılavuzu**       |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun.        |
|     **Cihazı Sil**      |                              /                               | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |



##### Zamanlama ayarları

1. adım — Ekleme sayfasına gitmek için “**Zamanlama** ![Timing](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Timing.png)” seçeneğine dokunun.

2. adım — Zamanlama yapılandırma sayfasına gitmek için sağ üstteki **+** simgesine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-362-305dc90a0870.png" width="200" />
</div>


- İşlemin yapılacağı saati ve haftanın hangi günlerinde tekrarlanacağını seçin.
- Yürütülecek işlem — Ayarlanan saatte rölenin yapmasını istediğiniz işlemi seçin.

##### Geri sayım ayarları

Ekleme sayfasına gitmek için “**Geri sayım** ![Countdown](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Countdown.png)” seçeneğine dokunun.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-354-4b3d35750473.png" width="200" />
</div>


- İşlemin ne kadar süre sonra yapılacağını seçin.
- Yürütülecek işlem — Ayarlanan süre dolduğunda yapılmasını istediğiniz işlemi seçin.

##### Tüketim önizlemesi

Anlık güç, akım ve gerilim dâhil gerçek zamanlı elektrik verilerini kontrol edin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-363-4d739ec47b2c.png" width="300" />
</div>


Günlük, haftalık, aylık ve yıllık elektrik tüketimi eğilimleri gösterilir.

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231222140753803.png" width="150" />
</div>


> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — Tüketim verilerinin güncellenmesi birkaç dakika gecikir.

---



<br />

### 4.16 İç Mekan IP Kamera

[İç Mekan IP Kamera](https://www.roombanker.com/products/indoor-security-camera/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/video-alarm-device/indoor-ipc/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/video-alarm-device/indoor-ipc/quick-start-guide) bağlantılarına dokunun.


#### 4.16.1 Görünüm

<div align="left">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-368-d9fa2b012c08.png" width="700" />
</div>
<div align="left">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-369-2313c7e25002.png" width="700" />
</div>

#### 4.16.2 Yönlendiriciyi ayarlama

Cihaz 2,4 GHz ve 5 GHz Wi-Fi ağlarını destekler.<br />
SSID ve şifrenin elinizde olduğundan emin olun.<br />

![indoor-qsg-5](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-370-46cd2bcfdee7.png)

**Not** 
Wi-Fi SSID’si ve şifresi ayrı ayrı 24 karakteri aşmamalıdır.<br />
Cihaz Wi-Fi ağına bağlanamıyorsa veya ağ değiştirmek istiyorsanız cihazı sıfırlamak için RESET düğmesini 5 saniye basılı tutun.<br />  

#### 4.16.3 İç Mekan IP Kamera ekleme

#### 4.16.3.1 Ağ yapılandırması

<div align="left">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-371-fbe145ddee38.png" width="350" height="70" />
</div>

1. Kameraya güç vermek için kabloyu takın. Kırmızı gösterge yanıp sönmeye başlayana kadar bekleyin.<br />
2. “+ → Tara” seçeneğine dokunun ve kamerayı eklemek için QR kodunu tarayın.<br />
3. Wi-Fi üzerinden internete bağlanın. Bağlantı kurulduğunda mavi gösterge yanar.<br />

![indoor-qsg-6](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-372-b4ec20fe9eae.png) 

<br />

#### 4.16.3.2 **Ağı yeniden yapılandırma**<br />

**Ağı yeniden yapılandırmadan önce cihazı sıfırlamanız gerekir.**<br />
Sıfırlama düğmesini 5 saniyeden uzun süre basılı tutun. Sıfırlama başarılı olduğunda cihaz bir kez bip sesi çıkarır ve kamera otomatik olarak bir kez döner. Dönüşün tamamlanmasını bekleyin, ardından ağ yapılandırmasını başlatın.<br />
**Sıfırlama düğmesinin konumu görselde gösterilmiştir.**<br />
![indoor-qsg-6](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-373-ec4dbfd155b1.png)  
<br />


#### 4.16.4 Kontrol paneli

|      **Parametre**         |    **Ayarlar**                                                          | **Anlamı**                                                                                                            |
| :------------------------: | :---------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------------------------------- |
| **Ekran görüntüsü**             | /                                | Kameranın görüş alanının ekran görüntüsünü alabilirsiniz. Görüntüler cep telefonuna kaydedilir. |
| **Lens anahtarı**            | AÇIK / KAPALI                         | Lensi elle açıp kapatabilirsiniz. Değişiklik hemen uygulanır. Varsayılan olarak kapalıdır. |
| **Kayıt**              | /                                | Geçerli videoyu kaydedip cep telefonunda saklayabilirsiniz. |
| **Video çözünürlüğü**       | 2K / 480p / Otomatik                 | Video çözünürlüğünü değiştirir. Varsayılan ayar Otomatik’tir. |
| **Ses**                  | AÇIK / KAPALI                          | Video önizleme sayfasında kamera sesini açıp kapatabilirsiniz. |
| **Sesli iletişim**    | /                                | Gerçek zamanlı ses iletmek için ses düğmesini basılı tutun. Düğmeyi bıraktığınızda karşı tarafın yanıtını hemen duyarsınız. Beklemeden, yüz yüze konuşur gibi iletişim kurabilirsiniz. |
| **Yatay / Dikey hareket**               | Yatay 0–350°, dikey 50° ile -45° arası   | Kameranın izleme açısını yukarı, aşağı, sol ve sağ düğmeleriyle ayarlayabilirsiniz.  |
| **Ses**                  | AÇIK / KAPALI                          | Video önizleme sayfasında kamera sesini açıp kapatabilirsiniz. |
| **Oynatma zamanını seç**   | /                                | Videoyu oynatmak için belirli bir zaman seçebilirsiniz. |
| **Kayıtlı videoyu sil**  | /                                | Seçilen video kayıtlarını silebilirsiniz. |
| **Bellek kartı kapasitesi**   | /                                | TF kartın durumunu, toplam ve kalan kapasitesini kontrol edebilirsiniz. |
| **Oynatma geçmişi**       | AÇIK / KAPALI                          | **Kayıt anahtarı** — Açık/Kapalı.<br /> **Tüm gün kayıt** — 24 saat kayıt.<br /> **Olay kaydı** — Olay algılandığında kayıt yapılır. |

<br />

#### 4.16.5 Ayarlar

|      **Parametre**      |                          **Değer**                           | **Anlamı**                                                  |
| :---------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **Temel Bilgiler**   | ![Outdoor Info](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-374-3cc6aed84b38.png)     | MAC adresi ve seri numarası gibi temel cihaz bilgilerini kontrol edebilirsiniz.<br />Cihaz adını burada değiştirebilirsiniz.<br />Cihazın sürüm bilgilerini görüntüleyin ve yeni sürüm varsa güncelleyin.|
| **Konum**            | ![Location](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-375-fbb59a3c0efc.png) | Kameranın kurulum yerini seçin. Özel bir ad verebilirsiniz.|
| **Kullanıcı Yönetimi**     | ![User](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-376-219b72df7b01.png)     | Kamerayı uygulama kullanıcısıyla paylaşma<br /> 1. Uygulamada “İç Mekan Kamera Ayarları / Kullanıcı Yönetimi” bölümüne girin.<br /> 2. Kullanıcı Davet Et’e dokunun ve Yönetici veya Normal Kullanıcı rolünü seçin.<br /> 3. Paylaşım yapılacak kullanıcının e-posta adresini girin.<br /> 4. Davet edilen kullanıcı Mesajlar sayfasını açıp üstteki Kamera Paylaşımı bölümüne geçmelidir.<br /> 5. Davet burada görünür. Kullanıcı Kabul Et’e dokunarak işlemi tamamlar.<br /> |
| **Ayarlar**            | /    | Hub ayarlarını yalnızca kameranın süper yöneticisi değiştirebilir. Kamerayı Hub ile buradan eşleştirebilirsiniz.<br />**Eğitim videosu** https://www.youtube.com/watch?v=fh2F6l76WKw|
| **Ses**               | /    | Gürültü algılama ve olağan dışı sesleri tarama desteklenir. Varsayılan olarak kapalıdır.                  |
| **Hareket algılama**    | ![Motion](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-377-158b624f0952.png)   | **Hareket algılama** — Açıldığında canlı görüntüdeki hareketleri anlık olarak algılar ve ayarlanan işlemleri tetikler.<br />**İnsan şekli filtresi** — Yalnızca insan hareketlerine tepki vererek yanlış alarmları azaltır.<br />**Algılama yapılandırması**<br /> 1. Algılama hassasiyeti<br />Hassasiyeti ihtiyaca göre ayarlayın.<br /> 2. Algılama zamanı<br />Tüm günü veya belirli bir zaman aralığını seçin. Her gün tekrarlayabilir veya özel bir tekrar düzeni ayarlayabilirsiniz.<br /> 3. Algılama alanı<br />Kapı veya oturma odası gibi izlenecek alanları seçip ilgisiz alanları hariç tutun.<br />**Algılama alarmı**<br /> 1. Alarm aralığı<br />Tekrarlanan alarmları ve gereksiz depolama kullanımını önlemek için aralığı ayarlayın [30 sn / 1 dk / 3 dk / 5 dk].<br /> 2. Kayıt süresi<br />Hareketle tetiklenen video kaydının süresi [1 dk / 2 dk / 3 dk].<br />|
| **Kamera ayarları**     | ![Settings](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-378-573009ed4c74.png) | **Wi-Fi**<br />Wi-Fi ağını değiştirebilir, bağlantı durumunu, sinyal gücünü ve IP adresini görebilirsiniz.<br />**Mesaj bildirimleri**<br />Etkinleştirdiğinizde kameradan önemli uyarılar alırsınız.<br />**Hareket takibi**<br />Olağan dışı bir durum algılandığında hedefi otomatik olarak izler ve hareket rotasını kesintisiz kaydeder.<br />**Görüntüyü çevir**<br />Açıldığında kamera önizlemesindeki görüntü ters çevrilir.<br />**Gizlilik modu**<br />Ayarlar sayfasından lensi elle açıp kapatabilirsiniz. Değişiklik hemen uygulanır. Lensi açıp kapatmak için zamanlanmış görevler de tanımlayabilirsiniz.<br />**Cihaz ses düzeyi**<br />Anahtarla cihazın hoparlörünü açıp kapatabilir veya ses düzeyini ayarlayabilirsiniz.<br />**Zamanlanmış devriye**<br />Kamera belirlenen saatte bir tam devriye turu yapar. Yeni devriyeler varsayılan olarak etkindir. Aynı saati birden fazla kez ayarlamayın. En fazla 10 devriye eklenebilir.<br />**ONVIF ayarları**<br />ONVIF açıldığında cihazın seri numarası (SN), IP adresi, kullanıcı adı ve şifresi gösterilir. Şifre 4–16 karakter olmalı ve yalnızca harf (a–z, A–Z) ve rakam (0–9) içermelidir.<br />**Kamerayı yeniden başlat**<br />Kamerayı yeniden başlatır. |
| **Depolama yönetimi**  | ![Settings](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-379-0e8066a10957.png) | TF kartın durumunu, toplam ve kalan kapasitesini kontrol edebilir, kaydı açıp kapatabilirsiniz. |
| **Kullanıcı Kılavuzu**          | /    | Cihazın kullanım kılavuzunu görüntülemek için dokunun.               |
| **Cihazı Sil**       | /    | Cihazı Hub’dan silin.                                |


<br />

#### 4.16.6 Temel özellikler

- **Dörtlü görünüm**
  
<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-380-6a262411a6d6.png" width="300" />
</div>

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-381-a64f6d80dc3d.png" width="300" />
</div>

Tek ekranda aynı anda en fazla dört kameranın canlı görüntüsünü izleyebilirsiniz.<br />

- **Dijital yakınlaştırma**

Ayrıntıları görmek için görüntüyü akıcı biçimde 16 kata kadar yakınlaştırıp uzaklaştırabilirsiniz.<br />

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-382-552019385cf0.png" width="300" />
</div>

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-383-f9df5c9b180a.png" width="300" />
</div>

### 4.17 Dış Mekan IP Kamera

[Dış Mekan IP Kamera](https://www.roombanker.com/products/outdoor-security-camera/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/video-alarm-device/outdoor-ipc/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/video-alarm-device/outdoor-ipc/quick-start-guide) bağlantılarına dokunun.


#### 4.17.1 Görünüm

<div align="left">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-384-30b7995d40d9.png" width="500" height="200"/>
</div>
<div align="left">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-385-599ca6b71534.png" width="700" />
</div>

#### 4.17.2 Yönlendiriciyi ayarlama

Cihaz 2,4 GHz Wi-Fi destekler (5 GHz desteklemez).<br />  
Wi-Fi ağına bağlanmadan önce yönlendiriciyi yapılandırıp Wi-Fi SSID’sini ve şifresini not edin.<br />

![outdoor-qsg-5](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-386-0257df7d3944.png)
<br />

#### 4.17.3 Dış Mekan IP Kamera ekleme

<div align="left">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-371-fbe145ddee38.png" width="350" height="70" />
</div>
<br />

#### 4.17.3.1 Ağ yapılandırması

1. Kameraya güç vermek için kabloyu takın. Kırmızı gösterge yanıp sönmeye başlayana kadar bekleyin.<br />  
2. “+ → Tara” seçeneğine dokunun ve kamerayı eklemek için QR kodunu tarayın.<br />  
3. Wi-Fi üzerinden internete bağlanın. Bağlantı kurulduğunda mavi gösterge yanar.<br />  

![outdoor-qsg-6](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-387-95b84035a4c9.png)  
<br />

#### 4.17.3.2 **Ağı yeniden yapılandırma**<br />
**Ağı yeniden yapılandırmadan önce cihazı sıfırlamanız gerekir.**<br />
Sıfırlama düğmesini 5 saniyeden uzun süre basılı tutun. Sıfırlama başarılı olduğunda cihaz bir kez bip sesi çıkarır ve kamera otomatik olarak bir kez döner. Dönüşün tamamlanmasını bekleyin, ardından ağ yapılandırmasını başlatın.<br />
**Sıfırlama düğmesinin konumu görselde gösterilmiştir.**<br />
![outdoor-qsg-6](https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/outdoor-ipc/um/out.png)  
<br />

#### 4.17.4 Kontrol paneli

|      **Parametre**         |    **Ayarlar**                                                          | **Anlamı**                                                                                                            |
| :------------------------: | :---------------------------------------------------------------------: | ---------------------------------------------------------------------------------------------------------------------- |
| **Ekran görüntüsü**             | /                                | Kameranın görüş alanının ekran görüntüsünü alabilirsiniz. Görüntüler cep telefonuna kaydedilir. |
| **Alarm**                  | AÇIK / KAPALI                         | Kamera alarm sesi çalar. Varsayılan olarak kapalıdır. |
| **Kayıt**              | /                                | Geçerli videoyu kaydedip cep telefonunda saklayabilirsiniz. |
| **Kamera ışığı**           | AÇIK / KAPALI                         | Kamera ışığını açıp kapatır. Varsayılan olarak kapalıdır. |
| **Sesli iletişim**    | /                                | Gerçek zamanlı ses iletmek için ses düğmesini basılı tutun. Düğmeyi bıraktığınızda karşı tarafın yanıtını hemen duyarsınız. Beklemeden, yüz yüze konuşur gibi iletişim kurabilirsiniz. |
| **Lens dönüşü**          | Yatay 0–350°, dikey -90° ile 30° arası   | Kameranın izleme açısını yukarı, aşağı, sol ve sağ düğmeleriyle ayarlayabilirsiniz.  |
| **Ses**                  | AÇIK / KAPALI                          | Video önizleme sayfasında kamera sesini açıp kapatabilirsiniz. |
| **Video çözünürlüğü**       | 2K / 480p / Otomatik                 | Video çözünürlüğünü değiştirir. Varsayılan ayar Otomatik’tir. |
| **Oynatma zamanını seç**   | /                                | Videoyu oynatmak için belirli bir zaman seçebilirsiniz. |
| **Kayıtlı videoyu sil**  | /                                | Seçilen video kayıtlarını silebilirsiniz. |
| **Bellek kartı kapasitesi**   | /                                | TF kartın durumunu, toplam ve kalan kapasitesini kontrol edebilirsiniz. |
| **Olay kaydı anahtarı** | AÇIK / KAPALI                          | Açık — Olay algılandığında kaydeder.<br />Kapalı — Kayıt yapmaz. |
<br />

#### 4.17.5 Ayarlar

|      **Parametre**      |                          **Değer**                           | **Anlamı**                                                  |
| :---------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **Temel Bilgiler**   | ![Outdoor Info](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-389-2070204cddc1.png)     | MAC adresi ve seri numarası gibi temel cihaz bilgilerini kontrol edebilirsiniz.<br />Cihaz adını burada değiştirebilirsiniz.<br />Cihazın sürüm bilgilerini görüntüleyin ve yeni sürüm varsa güncelleyin.|
| **Konum**            | ![Location](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-375-fbb59a3c0efc.png) | Kameranın kurulum yerini seçin. Özel bir ad verebilirsiniz.|
| **Kullanıcı Yönetimi**     | ![User](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-376-219b72df7b01.png)     | Kamerayı uygulama kullanıcısıyla paylaşma<br /> 1. Uygulamada “Dış Mekan Kamera Ayarları / Kullanıcı Yönetimi” bölümüne girin.<br /> 2. Kullanıcı Davet Et’e dokunun ve Yönetici veya Normal Kullanıcı rolünü seçin.<br /> 3. Paylaşım yapılacak kullanıcının e-posta adresini girin.<br /> 4. Davet edilen kullanıcı Mesajlar sayfasını açıp üstteki Kamera Paylaşımı bölümüne geçmelidir.<br /> 5. Davet burada görünür. Kullanıcı Kabul Et’e dokunarak işlemi tamamlar.<br /> |
| **Ayarlar**               | /    | Hub ayarlarını yalnızca kameranın süper yöneticisi değiştirebilir. Kamerayı Hub ile buradan eşleştirebilirsiniz.<br />**Eğitim videosu** https://www.youtube.com/watch?v=fh2F6l76WKw|
| **Hareket algılama**    | ![Motion](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-390-9155b6dfc88b.png)   | **Hareket algılama** — Açıldığında canlı görüntüdeki hareketleri anlık olarak algılar ve ayarlanan işlemleri tetikler.<br />**İnsan şekli filtresi** — Yalnızca insan hareketlerine tepki vererek yanlış alarmları azaltır.<br />**Algılama yapılandırması**<br /> 1. Algılama hassasiyeti<br />İhtiyaca göre ayarlayın. Değer arttıkça hassasiyet artar [1–10].<br /> 2. İnsan şekli algılama hassasiyeti<br />İhtiyaca göre ayarlayın. Değer arttıkça hassasiyet artar [1–5].<br /> 3. Algılama zamanı<br />Tüm günü veya belirli bir zaman aralığını seçin. Her gün veya özel bir düzende tekrarlayabilirsiniz.<br /> 4. Algılama alanı<br />Kapı veya oturma odası gibi izlenecek alanları seçip ilgisiz alanları hariç tutun.<br />**Algılama alarmı**<br /> 1. Alarm aralığı<br />Tekrarlanan alarmları ve gereksiz depolama kullanımını önlemek için aralığı ayarlayın [2 dk / 5 dk / 10 dk / Kapalı].<br /> 2. Kayıt süresi<br />Hareketle tetiklenen video kaydının süresi [10 sn / 20 sn / 30 sn].<br /> 3. Ses ve ışık<br />Sesli ve ışıklı alarm yöntemini ve programını yapılandırabilirsiniz.<br /> 3.1 Alarm seçenekleri — Yalnızca ses, yalnızca ışık veya ses ve ışık birlikte.<br /> 3.2 Alarm programı — Başlangıç ve bitiş saatleri ile tekrar sıklığını ayarlayabilirsiniz. Başlangıç saati mevcut saatten önceyse program aynı gün, sonraysa ertesi gün çalışır.<br /> |
| **Kamera ayarları**     | ![Settings](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-391-a60c8a0ef0f6.png) | **Mesaj bildirimleri**<br />Etkinleştirdiğinizde kameradan önemli uyarılar alırsınız.<br />**Gece görüş modu**<br />Gece görüşündeki görüntünün rengini özelleştirebilirsiniz.<br />**Cihaz ses düzeyi**<br />Anahtarla hoparlörü açıp kapatabilir veya ses düzeyini ayarlayabilirsiniz.<br />**Görüntüyü çevir**<br />Açıldığında kamera önizlemesindeki görüntü ters çevrilir.<br />**Kamerayı yeniden başlat**<br />Kamerayı yeniden başlatır. |
| **Depolama yönetimi**  | ![Storage](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-392-02febef950bc.png)  | TF kartın durumunu, toplam ve kalan kapasitesini kontrol edebilirsiniz.<br />Olay algılandığında kayıt yapma özelliğini açıp kapatabilirsiniz. |
| **Kullanıcı Kılavuzu**          | / | Cihazın kullanım kılavuzunu görüntülemek için dokunun.               |
| **Cihazı Sil**       | / | Cihazı Hub’dan silin.                                |

<br />


#### 4.17.6 Temel özellikler

- **Dörtlü görünüm**
  
<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-380-6a262411a6d6.png" width="300" />
</div>

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-381-a64f6d80dc3d.png" width="300" />
</div>

Tek ekranda aynı anda en fazla dört kameranın canlı görüntüsünü izleyebilirsiniz.<br />

- **Dijital yakınlaştırma**

Ayrıntıları görmek için görüntüyü akıcı biçimde 16 kata kadar yakınlaştırıp uzaklaştırabilirsiniz.<br />

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-382-552019385cf0.png" width="300" />
</div>

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-383-f9df5c9b180a.png" width="300" />
</div>

### 4.18 Dış Mekan PIR Sensörü (IR+MW)

Ayrıntılı bilgi için [teknik özellikler](/tr/motion-sensor/outdoor-pir-sensor/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/motion-sensor/outdoor-pir-sensor/quick-start-guide) bağlantılarına dokunun. 
<!-- Todo about [PIR sensors](https://www.roombanker.com/products/pir-sensor/). -->

**Cihaz ekleme videosu**
https://www.youtube.com/watch?v=Y-hMYtQCR5c

#### 4.18.1 Görünüm

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-181-439f9a2141c4.png" width="400" />
</div>


| **Görünüm**                | **Açıklama**                                              |
| :---------------------------- | :-------------------------------------------------------------- |
| **Kayıt modu**         | Cihaza güç verildiğinde veya ağ düğmesi basılı tutulduğunda yeşil ışık yanıp söner (250 ms yanar / 750 ms söner).          |
| **Beni Bul**                   | Yeşil ışık yanıp söner (1 sn yanar / 1 sn söner).                                                       |
| **Sinyal gücü algılama** | 2 dakika sonra otomatik kapanır.<br /> **Güçlü** — Yeşil (3 sn yanar / 3 sn söner)<br /> **Orta** — Turuncu (3 sn yanar / 3 sn söner)<br /> **Zayıf** — Kırmızı (3 sn yanar / 3 sn söner)<br /> **Sinyal yok** — Kırmızı (250 ms yanar / 250 ms söner)<br /> |
| **Hareket algılandı**           | Kırmızı ışık 500 ms’de bir yanıp söner.                                                         |


#### 4.18.2 Durum
<!-- Todo
<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/PIR%20State.png" width="250" />
</div>
-->

|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|    **Kurma Durumu**     |                         Kurulu / Devre dışı                         | PIR Sensörünün kurma durumunu gösterir. Kurulu olduğunda hareket algılayabilir ve alarmı hemen Hub’a iletebilir.<br />*PIR Sensörü enerji tasarrufu için uyku moduna geçer.* |
|   **Alarm Durumu**    |                        Normal / Alarm                        | PIR Sensörünün tetiklenip tetiklenmediğini gösterir.<br />*Alarm yalnızca sensör kuruluysa tetiklenir.* |
|    **Kapak durumu**     |                      Normal / Tetiklendi                      | Cihaz kapağının açık olup olmadığını gösterir.                 |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir.       |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|  **Pil Durumu**   | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Cihazın pil seviyesini gösterir.<br />*Pil seviyesi düşükse simge kırmızıya döner ve uygulamada arıza bildirimi alırsınız.* |

#### 4.18.3 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-267-5df06a400922.png" width="250" />
</div>


|      **Parametre**        |                          **Değer**                           | **Anlamı**                                                  |
| :----------------------:  | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**    |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz.<br /> |
|       **Oda Ekle**        | ![image-20231221233352230](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-268-b17c3e0e8049.png) | Önceden oluşturduğunuz bir odayı seçip PIR Sensörünü bağlayabilirsiniz.<br />*Sensör odanın ürün listesinde görünür ve oda kurulduğunda algılamaya başlayabilir.* |
|       **Beni Bul**         |          | Birçok cihaz arasından bu cihazı bulmanızı sağlar. Etkinleştirdiğinizde cihazın göstergesi yeşil yanıp söner ve cihazı hızla bulabilirsiniz. |
| **Sinyal Gücü Testi**  | ![outdoor-pir-2](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-186-f01d3d62d450.png) | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer. Etkinleştirdiğinizde sinyal gücünü cihaz göstergesinden ve uygulamadaki geri bildirimden kontrol edebilirsiniz. |
| **Alarm LED göstergesi**  |                           AÇIK / KAPALI                          | Etkinse alarm sırasında gösterge yanar, devre dışıysa sönük kalır. |
|  **Kurulum Testi**    |          | PIR Sensörünün doğru kurulup kurulmadığını sınar. İşlevi açıp odada yürüyerek sensörün hareketi algılayıp alarm verdiğini kontrol edebilirsiniz. Algılama başarılıysa gösterge kırmızı yanıp söner. |
| **Sabotaj algılama**      |                            AÇIK / KAPALI                         | Sabotaj algılama açıkken Hub kurulu durumdaysa sabotaj anahtarının tetiklenmesi alarm verir. |
| **Algılama Hassasiyeti** |                    Yüksek / Orta / Düşük                      | Yanlış ve kaçırılan alarmları azaltmak ve algılama doğruluğunu artırmak için hassasiyeti kurulum ortamına göre ayarlayın. |
| **Yazılım Güncelleme**      |          | Cihaz yazılımı kablosuz olarak uzaktan güncellenebilir. Sistem yeni sürümleri düzenli olarak kontrol eder. Hub internete bağlıyken güncellemeleri mobil uygulamadan indirip yükleyebilirsiniz. |
|    **Cihazı Devre Dışı Bırak**     |                           AÇIK / KAPALI                           | Bu seçenek açıksa cihazın alarm ve arıza bilgileri artık Hub’a ve uygulamaya iletilmez.<br />*Cihazı yalnızca arızalıysa devre dışı bırakmanız önerilir. Bu işlevi açmadan önce cihazın tehlikeyi algılamaması ve alarm vermemesi durumunda oluşabilecek yaralanma veya maddi hasar riskini anladığınızdan emin olun.* |
| **Ana Sayfada Göster**   |                           AÇIK / KAPALI                            | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|      **Kullanıcı Kılavuzu**       |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun.               |
|    **Cihazı Sil**      |                              /                               | Cihazı Hub’dan silin.                                |
|    **24 saat alarm**      |                           AÇIK / KAPALI                            | Cihazı 24 saat kurulu olacak şekilde ayarlayın. Her tetiklendiğinde alarm verir. |


<br />

### 4.19 Kapı ve Pencere Sensörü G2

[Kapı ve Pencere Sensörü G2](https://www.roombanker.com/products/door-window-sensor-tilt/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/door-sensor/door-window-masking-sensor/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/door-sensor/door-window-masking-sensor/quick-start-guide) bağlantılarına dokunun.

#### 4.19.1 Görünüm

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/RBSS-MC2/RBSS-MC2-spec.png" width="200" />
</div>

| **Görünüm**                    | **Açıklama**                                              |
| --------------------------------- | ------------------------------------------------------------ |
| **LED göstergesi**                 | Kırmızı / Yeşil / Turuncu<br />*Alarm, sinyal gücü ve Beni Bul durumlarını gösterir.* |
| **Kayıt düğmesi**               | Cihazı Hub’a eklemek için 5 saniye basılı tutun.<br />*Kayıt düğmesi yalnızca cihazı yeniden eklemek veya başka bir Hub’a bağlamak için kullanılır.* |
| **Kurcalama anahtarı / düğmesi** | Kapaktaki kurcalama alarmını algılar.           |

#### 4.19.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-393-85691d17d994.png" width="250" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|    **Kurma Durumu**     |                         Kurulu / Devre dışı                         | Cihazın kurma durumunu gösterir. Kurulu olduğunda açılma ve kapanma olaylarını algılayıp alarmı hemen Hub’a iletebilir. |
|   **Alarm Durumu**    |                        Normal / Alarm                        | Kapı ve Pencere Sensörünün tetiklenip tetiklenmediğini gösterir.         |
|    **Kapak durumu**     |                      Normal / Tetiklendi                      | Cihaz kapağının açık olup olmadığını gösterir. |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|  **Pil Durumu**   | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Cihazın pil seviyesini gösterir.<br />*Pil seviyesi düşükse simge kırmızıya döner ve uygulamada arıza bildirimi alırsınız.* |

#### 4.19.3 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-394-02645e01acc3.png" width="250" />
</div>


|      **Parametre**       |                          **Değer**                           | **Anlamı**                                                  |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**   |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz. |
|   **Oda Ekle**           | ![image-20231222100954161](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-275-db9931199c16.png) | Önceden oluşturduğunuz bir odayı seçip cihazı bağlayabilirsiniz.<br />*Cihaz odanın ürün listesinde görünür. Alarm yalnızca oda kuruluysa tetiklenir.* |
|       **Beni Bul**        | ![MC Find me](https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/RBSS-MC2/door_window_sensor_flashing_green.png) | Birçok cihaz arasından bu cihazı bulmanızı sağlar.<br />Etkinleştirdiğinizde cihazın göstergesi yeşil yanıp söner ve cihazı hızla bulabilirsiniz. |
| **Sinyal Gücü Testi** | ![image-20231222101005495](https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/RBSS-MC2/door_window_sensor_flashing_green.png) | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer.<br />Etkinleştirdiğinizde sinyal gücünü cihaz göstergesinden ve uygulamadaki geri bildirimden kontrol edebilirsiniz. |
| **Alarm LED göstergesi**  |                           AÇIK / KAPALI                           | Etkinse alarm sırasında gösterge yanar, devre dışıysa sönük kalır. |
|    **Cihaz kalibrasyonu** |![image-20231222101005495](https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/RBSS-MC2/calibration.png) | Testten önce ve test sırasında Kapı ve Pencere Sensörünü kapalı konumda tutun. Yeşil LED’in yanıp sönmesi kalibrasyonun sürdüğünü gösterir. |
|  **Açılma sensörü**       |                           AÇIK / KAPALI                           | Devre dışı bırakıldığında manyetik kontak (reed anahtarı) tarafından tetiklenen mesaj ve alarmlar iletilmez. Diğer etkin algılama işlevleri etkilenmez. |
|    **Eğim sensörü** | ![image-20231222101005495](https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/RBSS-MC2/setting1.png) | **Eğim** — Alarmı tetikleyen açı eşiği. Seçenekler 5 / 10 / 15 / 20 / 25, varsayılan değer 5’tir.<br />**Eğim alarmı gecikmesi** — Eğim eşiğin üzerinde kalırsa bildirim gecikmeli iletilir (1–60 saniye, varsayılan 2 saniye).<br />|
|    **Harici kontak**  | ![image-20231222101005495](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-398-6bc4eb2896f7.png) | Harici kontak ve panjur desteklenir.<br /> **Panjur**<br /> **Alarm öncesi süre (sn)** — Bildirim gecikmesi [5/10/15/20/25/30, varsayılan 5].<br /> **Alarm öncesi darbe sayısı** — [2–7, varsayılan 2]. Alarm yalnızca sayılan darbe sayısı ayarlanan değere eşit veya ondan büyük olduğunda tetiklenir.<br />|
|    **Darbe sensörleri**     |                Düşük / Normal / Yüksek                           |  **Hassasiyet** — 3 seviye vardır (Düşük / Normal / Yüksek). Varsayılan Düşük’tür. Darbe algılandığında alarm tetiklenir.<br />|
|    **Yazılım Güncelleme**  |                              /                               | Cihaz yazılımı kablosuz olarak uzaktan güncellenebilir. Sistem yeni sürümleri düzenli olarak kontrol eder. Hub internete bağlıyken güncellemeleri mobil uygulamadan indirip yükleyebilirsiniz. |
|    **Cihazı Devre Dışı Bırak**    |                           AÇIK / KAPALI                           | Bu seçenek açıksa cihazın alarm ve arıza bilgileri artık Hub’a ve uygulamaya iletilmez.<br />*Cihazı yalnızca arızalıysa devre dışı bırakmanız önerilir. Bu işlevi açmadan önce cihazın tehlikeyi algılamaması ve alarm vermemesi durumunda oluşabilecek yaralanma veya maddi hasar riskini anladığınızdan emin olun.* |
| **Ana Sayfada Göster**  |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|    **24 saat alarm**     |                           AÇIK / KAPALI                            | Cihazı 24 saat kurulu olacak şekilde ayarlayın. Her tetiklendiğinde alarm verir. |
|      **Kullanıcı Kılavuzu**      |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun. |
|    **Cihazı Sil**     |                              /                               | Cihazı Hub’dan silin.               |

<br />

<!--
|    **Maskeleme önleme**             |                           AÇIK / KAPALI                            | Kasıtlı engelleme ve perdelemeyi önleyerek sabotaj yoluyla güvenliğin aşılmasını engeller.                     |
-->

### 4.20 Kablosuz Verici


[Kablosuz Verici](https://www.roombanker.com/products/wired-to-wireless-converter-alarm-transmitter/) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/integration/wireless-transmitter/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/integration/wireless-transmitter/quick-start-guide) bağlantılarına dokunun.

#### 4.20.1 Görünüm

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/transmitter/transmitter-front.png" width="200" />
</div>

| **Görünüm**                    | **Açıklama**                                                      |
| --------------------------------- | -------------------------------------------------------------------- |
| **LED göstergesi**                 | Kırmızı / Yeşil / Turuncu<br />*Alarm, sinyal gücü ve Beni Bul durumlarını gösterir.* |
| **Kayıt düğmesi**               | Cihazı Hub’a eklemek için 5 saniye basılı tutun.<br />*Kayıt düğmesi yalnızca cihazı yeniden eklemek veya başka bir Hub’a bağlamak için kullanılır.* |
| **+ –**                           | Kablolu cihaz bağlantısı için 3,3 V / 30 mA besleme çıkışı.     |
| **PO+ PO-**                       | Programlanabilir açık kolektörlü çıkış. Harici yukarı çekme direnci gerektirir. |
| **ALARM**                         | Kablolu cihaz bağlantı girişleri.                                |
| **TAMP**                          | Kablolu cihazın sabotaj anahtarı bağlantı girişleri.                    |

#### 4.20.2 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-399-555c87472bb4.png" width="250" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|    **Kurma Durumu**     |                         Kurulu / Devre dışı                         | Cihazın kurma durumunu gösterir. Kurulu olduğunda açılma ve kapanma olaylarını algılayıp alarmı hemen Hub’a iletebilir. |
|   **Alarm Durumu**    |                        Normal / Alarm                        | Vericinin tetiklenip tetiklenmediğini gösterir.         |
|    **Kapak durumu**     |                      Normal / Tetiklendi                      | Cihaz kapağının açık olup olmadığını gösterir. |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |
|  **Pil Durumu**   | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Cihazın pil seviyesini gösterir.<br />*Pil seviyesi düşükse simge kırmızıya döner ve uygulamada arıza bildirimi alırsınız.* |

#### 4.20.3 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-400-c77092ff0d9c.png" width="250" />
</div>

<!--
**Yüksek sıcaklık** — Üst sıcaklık sınırı aşıldığında alarm verir.<br />**Düşük sıcaklık** — Alt sıcaklık sınırının altına düşüldüğünde alarm verir.<br />**Maskeleme** — Cihazın maskelendiği algılandığında alarm verir.<br />**Tehdit kodu (açma)** — Tehdit kodu girildiğinde alarm verir.<br />
-->

|      **Parametre**       |                          **Değer**                           | **Anlamı**                                                  |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**   |                              /                               | MAC adresi ve seri numarası gibi temel cihaz bilgilerini görüntüleyebilir ve cihaz adını değiştirebilirsiniz. |
|   **Oda Ekle**           | ![image-20231222100954161](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-275-db9931199c16.png) | Önceden oluşturduğunuz bir odayı seçip cihazı bağlayabilirsiniz.<br />*Cihaz odanın ürün listesinde görünür. Alarm yalnızca oda kuruluysa tetiklenir.* |
|       **Beni Bul**        | ![MC Find me](https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/transmitter/transmitter-flashing.png) | Birçok cihaz arasından bu cihazı bulmanızı sağlar.<br />Etkinleştirdiğinizde cihazın göstergesi yeşil yanıp söner ve cihazı hızla bulabilirsiniz. |
|    **Alt cihaz türü**          |![transmit-setting-type](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-402-a650023538e4.png) | **İzinsiz giriş** — Hareket, kapı/pencere açılması veya başka dedektörlerin tetiklenmesiyle alarm verir.<br />**Yangın** — Yangın dedektörleri tetiklendiğinde alarm verir.<br />**Yardım alarmı**<br />Yardım talebi düğmesine basıldığında alarm verir.<br />**Panik Butonu** — Panik Butonuna basıldığında alarm verir.<br />**Gaz alarmı** — Gaz yoğunluğu sınırı aşıldığında alarm verir.<br />**Su kaçağı** — Su Kaçağı Dedektörleri alarmı tetikler.<br />**Cam kırılması** — Cam kırılma sensörü alarmı tetikler.<br />**Titreşim** — Titreşim sensörü tetiklendiğinde alarm verir. Bu olay türü yalnızca Darbe modunda kullanılabilir.<br />**Özel** — Kullanıcının yapılandırabildiği olay türüdür. Bu olay güvenlik şirketinin izleme merkezine iletilmez.<br /> |
|    **Harici Dedektör Tipi**   |![transmit-setting-external-detector-type](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-403-aa1a14730f54.png) |**Çift kararlı**, **Darbe**   |
|    **Güç çıkışı**             |![transmit-setting-power-output](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-404-0c807635ee8f.png) |1. **Her zaman etkin** (Her durumda çıkış sağlanır.)<br/> 2. **Devreden çıkarıldığında kapalı** (Sistem devreden çıkarıldığında güç çıkışı kesilir.)<br/> 3. **Her zaman devre dışı** (Her durumda çıkış kesilir.)|
|    **Harici cihaz modu**     |![transmit-setting-external-device-mode](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-405-147ec752e972.png) |1. **Normalde kapalı (NC)** — Kapalı giriş normaldir, aksi durumda alarm tetiklenir.<br/> 2. **Normalde açık (NO)** — Açık giriş normaldir, aksi durumda alarm tetiklenir. Varsayılan moddur.|
|    **Alarm sinyali çıkışı**      |![transmit-setting-external-device-mode](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-406-503f48b7f94a.png) |1. **Normalde kapalı (NC)** — Normalde düşük seviyeli çıkış verir. Alarmda x saniye boyunca yüksek seviyeli çıkış verir. Varsayılan moddur.<br/> 2. **Normalde açık (NO)** — Normalde yüksek seviyeli çıkış verir. Alarmda x saniye boyunca düşük seviyeli çıkış verir.<br/> 3. **Devre dışı** — İşlev kapanır, sinyal çıkışı olmaz.<br/>Not<br/>**x değeri** — 0 kesintisiz çıkış anlamına gelir. 1–255 saniye arası değerler çıkışın ne kadar süreceğini belirler. |
|    **Kurcalama ayarları**          |![transmit-setting-tamper](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-407-b493fb61516a.png) |1. **Normalde kapalı (NC)** — Kapalı giriş normaldir, aksi durumda alarm tetiklenir. Varsayılan moddur.<br/> 2. **Normalde açık (NO)** — Açık giriş normaldir, aksi durumda alarm tetiklenir.<br/> 3. **Devre dışı** — İşlev kapanır, giriş sinyali algılanmaz. |
| **Sinyal Gücü Testi** | ![image-20231222101005495](https://dusunprj.oss-us-west-1.aliyuncs.com/RBGW/pic/transmitter/transmitter-flashing.png) | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer.<br />Etkinleştirdiğinizde sinyal gücünü cihaz göstergesinden ve uygulamadaki geri bildirimden kontrol edebilirsiniz. |
|    **Yazılım Güncelleme**  |                              /                               | Cihaz yazılımı kablosuz olarak uzaktan güncellenebilir. Sistem yeni sürümleri düzenli olarak kontrol eder. Hub internete bağlıyken güncellemeleri mobil uygulamadan indirip yükleyebilirsiniz. |
|    **Cihazı Devre Dışı Bırak**    |                           AÇIK / KAPALI                           | Bu seçenek açıksa cihazın alarm ve arıza bilgileri artık Hub’a ve uygulamaya iletilmez.<br />*Cihazı yalnızca arızalıysa devre dışı bırakmanız önerilir. Bu işlevi açmadan önce cihazın tehlikeyi algılamaması ve alarm vermemesi durumunda oluşabilecek yaralanma veya maddi hasar riskini anladığınızdan emin olun.* |
| **Ana Sayfada Göster**  |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|    **24 saat alarm**     |                           AÇIK / KAPALI                            | Cihazı 24 saat kurulu olacak şekilde ayarlayın. Her tetiklendiğinde alarm verir. |
|      **Kullanıcı Kılavuzu**      |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun. |
|    **Cihazı Sil**     |                              /                               | Cihazı Hub’dan silin.               |

<br />

### 4.21 Kablosuz Tekrarlayıcı


[Kablosuz Tekrarlayıcı](https://www.roombanker.com/products/wireless-repeater) hakkında ayrıntılı bilgi için [teknik özellikler](/tr/hub/home-security-repeater/specification) ve [hızlı başlangıç kılavuzu (QSG)](/tr/hub/home-security-repeater/quick-start-guide) bağlantılarına dokunun.

**Tekrarlayıcıyı kullanma adımları**<br />
1. Uygulamanın V1.3.4 veya daha yeni bir sürümünü kullanın.<br />
2. Hub Ayarları → Sistem Bakımı → Yazılım Güncelleme bölümünden Hub yazılımını V1.3.4 veya daha yeni bir sürüme yükseltin.<br />
3. Hub’a bağlı tüm alt cihazları V1.2.0 veya daha yeni bir sürüme yükseltin.<br />
4. Kablosuz Tekrarlayıcıyı ekleyin.<br />
5. Kablosuz Tekrarlayıcıyı V1.2.0 veya daha yeni bir sürüme yükseltin.<br />

#### 4.21.1 Görünüm

![Setting](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-171-bf770c11bfd8.png)
<br />

| **Görünüm**        | **Açıklama**                                                      |
| ----------------------| -------------------------------------------------------------------- |
| **LED göstergesi**     | Kırmızı / Yeşil / Turuncu<br />*Alarm, sinyal gücü ve Beni Bul durumlarını gösterir.* |
| **Kayıt düğmesi**   | Cihazı Hub’a eklemek için 5 saniye basılı tutun.<br />*Kayıt düğmesi yalnızca cihazı yeniden eklemek veya başka bir Hub’a bağlamak için kullanılır.* |
| **Sinyal Gücü**   | Yeşil yanıp sönüyor — Sinyal güçlüdür. Cihazı buraya kurmanız önerilir.<br />Turuncu yanıp sönüyor — Sinyal orta düzeydedir. Cihaz buraya kurulabilir.<br />Kırmızı yanıp sönüyor — Sinyal zayıftır veya yoktur. Cihaz buraya kurulamaz.<br />  |

#### 4.21.2 Kablosuz Tekrarlayıcı ekleme

1. Ev Güvenlik Hub’ına, ardından “+” simgesine dokunun ve “Çevre Birimi Ekle” seçeneğini seçin.<br />
2. Cihaza güç vermek için yalıtım şeridini çekip çıkarın. Yeşil gösterge yanıp söner ve cihaz uygulamada görünür.<br />
**Not** — Cihaz uygulamada görünmüyorsa ve yeşil gösterge sönükse yeniden denemek için kayıt düğmesini 5 saniye basılı tutun.<br />
3. Bir oda atayın ve eklemeyi tamamlamak için “Tamam” seçeneğine dokunun.<br />
![Setting](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-173-ae36cb800d1e.png)
<br />

#### 4.21.3 Durum

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-408-2c5ed6e79109.png" width="250" />
</div>


|     **Parametre**     |                          **Değer**                           | **Anlamı**                                                  |
| :-------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
| **İlişkili sahne**  |                            0 ~ 64                            | Bu cihazla ilişkili özel sahne sayısını gösterir. Sahneleri görüntülemek ve yapılandırmak için dokunun.<br />*Ayrıntılar için [Bölüm 6. Sahne yönetimi](#charter-6-scene-management) bölümüne bakın.* |
|    **Güç kaynağı**   |              Bağlı / Bağlı değil                        | Kablosuz Tekrarlayıcının güç kaynağı durumu<br />**Bağlı** — Tekrarlayıcı güç kaynağına bağlıdır.<br />**Bağlı değil** — Güç kaynağı yoktur. |
|   **Pil Durumu**  | ![battery green](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/battery%20green.png) | Cihazın pil seviyesini gösterir.<br />*Pil seviyesi düşükse simge kırmızıya döner ve uygulamada arıza bildirimi alırsınız.*       |
|    **Kapak durumu**     |                      Normal / Tetiklendi                      | Cihaz kapağının açık olup olmadığını gösterir. |
|  **Sinyal Gücü**  | ![signal blue](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/signal%20blue.png) | Cihaz ile Hub arasındaki sinyal gücünü gösterir. |
| **Bağlantı Durumu** |                       Çevrimiçi / Çevrimdışı                       | Cihaz ile Hub arasındaki bağlantı durumunu gösterir.<br />*Cihaz çevrimdışıyken çalışmaz.* |

#### 4.21.4 Ayarlar

Sağ üst köşedeki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” simgesine dokunup **Ayarlar** bölümüne gidin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-409-9df7933d3dcb.png" width="250" />
</div>


|      **Parametre**       |                          **Değer**                           | **Anlamı**                                                  |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|  **Temel Bilgiler**   | ![image-20231222100954161](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-410-6f391d7aedf6.png) <br /> ![image-logo](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-411-34d427d13012.png)| MAC adresi ve seri numarası gibi temel bilgileri kontrol edebilir, cihaz adını ve logosunu değiştirebilirsiniz. |
|   **Oda Ekle**           | ![image-20231222100954161](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-275-db9931199c16.png) | Önceden oluşturduğunuz bir odayı seçip cihazı bağlayabilirsiniz.<br />*Cihaz odanın ürün listesinde görünür. Alarm yalnızca oda kuruluysa tetiklenir.* |
|       **Beni Bul**        | ![Find me](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-412-6cbc4c468ad9.png) | Birçok cihaz arasından bu cihazı bulmanızı sağlar.<br />Etkinleştirdiğinizde cihazın göstergesi yeşil yanıp söner ve cihazı hızla bulabilirsiniz. |
| **Sabotaj algılama**      |                            AÇIK / KAPALI                         | Sabotaj algılama açıkken Hub kurulu durumdaysa sabotaj anahtarının tetiklenmesi alarm verir.<br />Sabotaj algılamanın doğru çalışması için Kablosuz Tekrarlayıcının arka plakası takılı olmalıdır. |
| **Sinyal Gücü Testi** | ![Signal](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-413-c3f4ecc3970f.png)  | Uygun kurulum yerini seçmenize yardımcı olmak için test noktasında cihaz ile Hub arasındaki sinyal gücünü ölçer.<br />Etkinleştirdiğinizde sinyal gücünü cihaz göstergesinden ve uygulamadaki geri bildirimden kontrol edebilirsiniz. |
|  **İlişkili alt cihaz** | ![Associated](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-414-7e7106a8abff.png) |  Doğrudan Hub’a bağlı alt cihazlar Kablosuz Tekrarlayıcıyla ilişkilendirilebilir. İşlem başarılı olduğunda bu cihazlar Hub yerine doğrudan tekrarlayıcıya bağlanır. Mesajları tekrarlayıcı üzerinden Hub’a iletilir.<br />Tek seferde en fazla 20 alt cihaz ilişkilendirilebilir.|
|    **Yazılım Güncelleme**  |                              /                               | Cihaz yazılımı kablosuz olarak uzaktan güncellenebilir. Sistem yeni sürümleri düzenli olarak kontrol eder. Hub internete bağlıyken güncellemeleri mobil uygulamadan indirip yükleyebilirsiniz. |
|    **Cihazı Devre Dışı Bırak**    |                           AÇIK / KAPALI                           | Bu seçenek açıksa Kablosuz Tekrarlayıcının alarm ve arıza bilgileri artık Hub’a ve uygulamaya iletilmez.<br />*Cihazı yalnızca arızalıysa devre dışı bırakmanız önerilir. Açmadan önce cihazın tehlikeyi algılamaması ve alarm vermemesi durumunda oluşabilecek yaralanma veya maddi hasar riskini anladığınızdan emin olun.*<br />Kablosuz Tekrarlayıcı devre dışı bırakılırsa bağlı tüm alt cihazlar çalışmayı durdurur.|
| **Ana Sayfada Göster**  |                           AÇIK / KAPALI                           | Etkinleştirildiğinde cihaz hızlı erişim için ana sayfada görünür. |
|      **Kullanıcı Kılavuzu**      |                              /                               | Cihazın kullanım kılavuzunu görüntülemek için dokunun. |
|    **Cihazı Sil**     |                              /                               | Kablosuz Tekrarlayıcıyı Hub’dan silin.<br />Silme işleminden sonra bağlı cihazlar otomatik olarak Hub ile ilişkilendirilir. Çok uzaktaki alt cihazlar çevrimdışı görünür.             |


<br />


## Bölüm 5. Kullanıcı yönetimi {#charter-5-user-management}

### 5.1 Kullanıcı türü

Sistemde iki kullanıcı türü vardır — **Uygulama kullanıcısı** ve **Yerel kullanıcı**.

#### 5.1.1 Uygulama kullanıcısı

Sistemi yönetmek ve bildirim almak için uygulamayı kullanan kişilerdir. RB Link uygulamasına kayıtlı olmaları gerekir. Üç gruba ayrılırlar.

- **Süper Yönetici** — Hub’ı uygulamaya ilk ekleyen kullanıcıdır.
- **Yönetici** — Süper Yönetici tarafından uygulama üzerinden davet edilir ve yönetici olarak etkinleştirilir.
- **Normal Kullanıcı** — Süper Yönetici veya Yönetici tarafından uygulamadan davet edilir ve standart kullanıcı olarak etkinleştirilir.

#### 5.1.2 Yerel kullanıcı

Uygulamayı kullanmadan sistemi yalnızca Tuş Takımı ve Anahtarlık Kumandasıyla yöneten kişilerdir.

<br />

### 5.2 Kullanıcı yetkileri

<table class="center">
  <thead>
    <tr>
      <th rowSpan={3}>Kullanıcı türleri</th>
      <th colSpan={3}>Uygulama kullanıcısı</th>
      <th rowSpan={2}>Yerel kullanıcı</th>
    </tr>
    <tr>
      <th>Süper Yönetici</th>
      <th colSpan={1}>Yönetici</th>
      <th rowSpan={1}>Normal Kullanıcı</th>
    </tr>
    <tr>
      <th>1</th>
      <th>En fazla 4</th>
      <th>En fazla 32</th>
      <th>En fazla 32</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Cihaz ekleme</td>
      <td>√</td>
      <td>√</td>
      <td>×</td>
      <td>×</td>
    </tr>
    <tr>
      <td>Cihaz silme</td>
      <td>√</td>
      <td>√</td>
      <td>×</td>
      <td>×</td>
    </tr>
    <tr>
      <td>Sistem yapılandırması</td>
      <td>√</td>
      <td>√</td>
      <td>×</td>
      <td>×</td>
    </tr>
    <tr>
      <td>Sistemi kullanma</td>
      <td>√</td>
      <td>√</td>
      <td>√</td>
      <td>√</td>
    </tr>
    <tr>
      <td>Oda oluşturma/silme</td>
      <td>√</td>
      <td>√</td>
      <td>×</td>
      <td>×</td>
    </tr>
    <tr>
      <td>Sahne oluşturma/silme</td>
      <td>√</td>
      <td>√</td>
      <td>×</td>
      <td>×</td>
    </tr>
    <tr>
      <td>Sahne çalıştırma</td>
      <td>√</td>
      <td>√</td>
      <td>√</td>
      <td>×</td>
    </tr>
    <tr>
      <td>Mesaj bildirimi</td>
      <td>√</td>
      <td>√</td>
      <td>√</td>
      <td>×</td>
    </tr>
    <tr>
      <td>Uygulama kullanıcısı davet etme (Yönetici)</td>
      <td>√</td>
      <td>×</td>
      <td>×</td>
      <td>×</td>
    </tr>
     <tr>
      <td>Uygulama kullanıcısı davet etme (Standart)</td>
      <td>√</td>
      <td>√</td>
      <td>×</td>
      <td>×</td>
    </tr>
    <tr>
      <td>Yerel kullanıcı ekleme/silme</td>
      <td>√</td>
      <td>√</td>
      <td>×</td>
      <td>×</td>
    </tr>
    <tr>
      <td>Yetki devri</td>
      <td>√</td>
      <td>x</td>
      <td>×</td>
      <td>×</td>
    </tr>
  </tbody>
</table>








> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** 
>
> - Süper Yönetici ve Yönetici varsayılan olarak tüm odalara bağlıdır. Bu ayar değiştirilemez.
> - Süper Yönetici veya Yönetici, Normal Kullanıcıların ve Yerel Kullanıcıların oda bağlantılarını ayrı ayrı belirleyebilir. Sistem yetkileri de oda yetkileriyle sınırlıdır.
> - Süper Yönetici, Yönetici ve Normal Kullanıcı ayarlarını yapılandırabilir.
> - Yönetici yalnızca kendi ayarlarını ve Normal Kullanıcı ayarlarını yapılandırabilir.



<br />

### 5.3 Kullanıcıları yönetme

#### 5.3.1 Uygulama kullanıcılarını yönetme

##### Hub’ı uygulama kullanıcısıyla paylaşma

1. adım — Uygulamada `Benim` sayfasına girin, `Paylaş` seçeneğine dokunun ve paylaşacağınız **Hub** cihazını seçin.

2. adım — `Kullanıcı Davet Et` seçeneğine dokunun ve **Yönetici** veya **Normal Kullanıcı** rolünü seçin.

3. adım — Paylaşım yapılacak kullanıcının **e-posta** adresini girin.

<div align="center">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231221234908316.png" width="700" />
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-416-6f7df95add36.png" width="700" />
</div>


4. adım — Davet edilen kullanıcı `Mesajlar` sayfasına girip üstteki `Paylaşım` bölümüne geçmelidir.

5. adım — Davet burada görünür. Kullanıcı `Kabul Et` seçeneğine dokunarak işlemi tamamlar.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-417-9cadbe99ec17.png" width="200" />
</div>

##### Uygulama kullanıcısını yapılandırma

1. Paylaşım tamamlandığında **`Kullanıcı Yönetimi`** bölümüne gidin (Hub → **Ayarlar** → **Kullanıcı Yönetimi**). Yeni kullanıcı listede görünür.
2. Kullanıcının yetkilerini ayarlamak için sağındaki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” düğmesine dokunun.



<table class="center">
  <thead>
    <tr>
      <th colSpan={4}>Uygulama kullanıcısı ayarlarının açıklaması</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={5}>Bildirim ayarları</td>
      <td>Alarm</td>
      <td>Uygulama/SMS/Telefon araması</td>
      <td>Alarm durumunda Hub’ın uygulama, SMS veya telefon araması yoluyla bildirim göndermesini ayarlar.</td>
    </tr>
    <tr>
      <td>Arıza</td>
      <td>Uygulama/SMS/Telefon araması</td>
      <td>Arıza durumunda Hub’ın uygulama, SMS veya telefon araması yoluyla bildirim göndermesini ayarlar.</td>
    </tr>
    <tr>
      <td>Olay</td>
      <td>Uygulama</td>
      <td>Uygulamanın olay bildirimlerini alıp almayacağını belirler.</td>
    </tr>
    <tr>
      <td>İşlem</td>
      <td>Uygulama</td>
      <td>Uygulamanın işlem bildirimlerini alıp almayacağını belirler.</td>
    </tr>
    <tr>
      <td colspan={2}>Cep telefonu ekle</td>
      <td colspan="2">SMS ve telefon araması seçildiğinde alıcı olarak cep telefonu numarası eklenmelidir.</td>
    </tr>
    <tr>
      <td colspan={3}>Tuş Takımı kodu</td>
      <td>Kullanıcının Tuş Takımını kullanması için bir kod belirleyin.</td>
    </tr>
    <tr>
      <td colspan={3}>Anahtarlık Kumandası</td>
      <td>Kullanıcıya bir Anahtarlık Kumandası atayın.</td>
    </tr>
    <tr>
      <td colspan={3}>İlişkili Oda</td>
      <td>Kullanıcıya oda yetkileri atayın.</td>
    </tr>
    <tr>
      <td colspan={4}>Kullanıcıyı sil</td>
      </tr>
  </tbody>
</table>





> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** 
>
> - **Alarm**, **Arıza**, **Olay** ve **İşlem** bildirimleri [Bölüm 7. Bildirim yönetimi](#charter-7-notification-management) bölümünde ayrıntılı olarak açıklanmıştır.
> - SMS ve telefon araması yalnızca Ev Güvenlik Hub **R2 PRO** tarafından desteklenir. **R2** bu özellikleri desteklemez.
> - Her bildirim için Hub, sonuçtan bağımsız olarak her kullanıcıyı yalnızca bir kez arar ve yalnızca bir SMS gönderir.

#### 5.3.2 Yerel kullanıcıları yönetme

##### Yerel kullanıcı ekleme

1. adım — Hub’ın `Ayarlar` sayfasında `Kullanıcı Yönetimi` seçeneğine dokunun.

2. adım — Sayfanın üstündeki `Yerel Kullanıcı` bölümüne geçin.

3. adım — `Kullanıcı Ekle` seçeneğine dokunun, bir `Takma Ad` belirleyin ve bitirmek için `Tamam` seçeneğine dokunun.  

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-418-62cf9406d8af.png" width="700" />
</div>


Kullanıcı eklendikten sonra ayarlarını yapmak için sağındaki “![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png)” düğmesine dokunun.

**Yerel kullanıcı ayarlarının açıklaması**

| Ayar              | Açıklama                               |
| -------------------- | ----------------------------------------- |
| **PIN kodu**         | Kullanıcının Tuş Takımını kullanması için bir kod belirleyin. |
| **Anahtarlık Kumandası**           | Kullanıcıya bir Anahtarlık Kumandası atayın.              |
| **İlişkili Oda**      | Kullanıcıya oda yetkileri atayın.      |
| **Kullanıcı bilgileri** | Profili ve takma adı değiştirin.               |
| **Kullanıcıyı sil**      | Kullanıcıyı silin.                               |

---



<br />

## Bölüm 6. Sahne yönetimi {#charter-6-scene-management}

### 6.1 Güvenlik sahnesi

Güvenlik sahnesi, varsayılan kurma ve devreden çıkarma işlemlerini yapmanızı ve günlük güvenlik ihtiyaçlarınıza uygun özel kurma sahneleri oluşturmanızı sağlar.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-419-eeb741698000.png" width="300" />
</div>





#### 6.1.1 Varsayılan kurma / Devreden çıkarma

Uygulama üç varsayılan modu destekler — **Evde kurma** (“Ev ici Kur”), **Dışarıda kurma** (“Alarm Aktif”) ve **Devreden çıkarma** (“Alarm Pasif”). Bu düğmelere ana sayfadan da dokunabilirsiniz.

##### Evde kurma {#arm-stay}

Eve geldiğinizde sistemi kısmen kurmak için “![Arm Stay](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Arm%20Stay.png)” (Evde kurma) düğmesine dokunun. **>** simgesine dokunup **Evde kurma ayarları** sayfasına giderek iki seçeneği yapılandırabilirsiniz.

- **Etkin cihaz**

  “![Arm Stay](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Arm%20Stay.png)” düğmesine dokunduğunuzda yalnızca etkinleştirilmiş sensörler kurulur. Diğer sensörler devre dışı kalır.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-420-12bb482e8596.png" width="200" />
</div>


> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — Etkin cihazlar yalnızca Kapı ve Pencere Sensörü ve PIR Sensörü gibi standart izinsiz giriş sensörlerini kapsar. Su Kaçağı Dedektörü ve Duman Dedektörü gibi cihazlar 24 saat koruma sağlar. Kurma ve devreden çıkarma işlemlerinden etkilenmezler.



- **Siren açık / kapalı**

  Sireni kapatırsanız alarm tetiklendiğinde Hub’a bağlı sirenlerin hiçbiri alarm sesi çıkarmaz. Varsayılan olarak açıktır.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-421-eff506a9db55.png" width="300" />
</div>


<br />

##### Dışarıda kurma {#arm-away}

Evden çıkarken tüm sistemi kurmak için “![Arm Away](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Arm%20Away.png)” (Dışarıda kurma) düğmesine dokunun. **>** simgesine dokunup **Dışarıda kurma ayarları** sayfasına giderek iki seçeneği yapılandırabilirsiniz.

- **Etkin cihaz** (bkz. [Evde kurma](#arm-stay))

  Dışarıda kurma modunda tüm izinsiz giriş sensörleri etkinleştirilir. Bu sensörleri devre dışı bırakamazsınız.

- **Gecikme ayarı**

  - **Giriş Gecikmesi** — Eve döndüğünüzde sensör tetiklenirse sistem, devreden çıkarmanıza zaman tanımak için alarmı belirli bir süre geciktirir.
  - **Çıkış Gecikmesi** — Evden ayrılmanıza zaman tanımak için Dışarıda kurma düğmesine dokunduktan sonra sistem belirli bir süre bekleyip kurulur.



> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — Gecikme süresi 10 ile 300 saniye arasındadır. Gecikme etkinleştirildiğinde düğmenin altında geri sayım görünür. Varsayılan giriş ve çıkış gecikmesi 20 saniyedir.

<br />

- **Gecikme kuralları**
1. Gecikme süresi 10 ile 300 saniye arasında ayarlanabilir veya kapatılabilir.
2. Genel gecikme ayarı — Bu kurma modundaki tüm sensörler ana ayarda belirtilen aynı gecikme süresini kullanır.
3. Bağımsız gecikme
- Yalnızca Dışarıda kurma modunda kullanılabilir.
- Bağımsız gecikme etkinleştirildiğinde başlangıçta tüm sensörlerin gecikmesi kapalıdır.
- Ardından “Dışarıda kurma ayarları → Etkin cihaz → Sensör” bölümüne gidip her sensörün gecikmesini ayrı ayrı ayarlayın.
4. Hem Dışarıda kurma hem de Özel kurma gecikme ayarlarını destekler. Sensör için en son uygulanan ayar geçerlidir.
Örnek için ön koşul — PIR1 hem Dışarıda kurma hem de Özel kurma sahnesine dâhildir.

| Senaryo       | 1. adım                                                             | 2. adım                                                             | Sonuç             |
| ---------------| -------------------------------------------------------------------| -------------------------------------------------------------------| -------------------|
| Senaryo 1      | Özel kurmada giriş gecikmesini 10 saniyeye ayarlayın.                           | Dışarıda kurmada bağımsız gecikmeyi seçip PIR1 gecikmesini 20 saniyeye ayarlayın.|PIR1 gecikmesi 20 saniyedir. |
| Senaryo 2      | Dışarıda kurmada bağımsız gecikmeyi seçip PIR1 gecikmesini 10 saniyeye ayarlayın.| Özel kurmada giriş gecikmesini 30 saniyeye ayarlayın.                           | PIR1 gecikmesi 30 saniyedir.|

##### Devreden çıkarma

Evdeyken tüm izinsiz giriş sensörlerini devreden çıkarmak için “![disarm button](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/disarm%20button.png)” (Devreden çıkar) düğmesine dokunun. Devreden çıkarma ayarlarında bu düğmeye dokunduğunuzda hangi sensörlerin etkin kalacağını görebilirsiniz.

Sistem devreden çıkarıldığında tüm alarm simgeleri kaybolur ve siren sesi kesilir.

<br />

#### 6.1.2 Özel kurma

Varsayılan kurma ve devreden çıkarma modlarına ek olarak en fazla sekiz **Özel kurma sahnesi** ekleyebilirsiniz. 

Örneğin giriş ve bahçeyi izlerken yatak odasını kurmadan bırakan bir **Gece modu** oluşturabilirsiniz. Yapılandırdıktan sonra Ana sayfa veya Sahne sayfasında tek dokunuşla Gece modunu etkinleştirebilirsiniz.

Özel Kurma Ekle’ye dokunduğunuzda veya Özel kurma ayarlarına gittiğinizde şu seçenekleri görürsünüz.<br />

1. **Etkin cihaz** — Evde kurma bölümüne bakın ([Etkin cihaz](#arm-stay)).<br />
2. **Gecikme ayarı** — Dışarıda kurma bölümüne bakın ([Gecikme ayarı](#arm-away)).<br />
3. **Siren** — Evde kurma bölümüne bakın ([Siren açık/kapalı](#arm-stay)).<br />
4. **Ana Sayfada Göster** — Etkinleştirildiğinde sahne ana sayfada görünür ve düğmesine kolayca erişebilirsiniz.<br />

Kurallar<br />
1. Özel kurma modları aynı sensörleri birbirleriyle paylaşamaz. Ancak Evde kurma veya Dışarıda kurma modlarıyla paylaşabilirler.<br />
2. Birden fazla özel kurma modu aynı anda kurulabilir. Kurmak için dokunun, devreden çıkarmak için tekrar dokunun.<br />
3. Uygulamanın ana ekranındaki “Devreden çıkar” düğmesi tüm bölgeleri devreden çıkarır.<br />

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-422-3a6f49bc9cd5.png" width="400" />
</div>


<br />

### 6.2 Özel sahne

İki tür özel sahne vardır.

- **Elle tetikleme**

  Oluşturduğunuz sahne Sahne sayfasında görünür. Sahneyi tetiklemek için üzerine dokunun.

- **Otomatik tetikleme**

  Oluşturduğunuz sahne Sahne sayfasında görünür. Koşul gerçekleştiğinde görev otomatik olarak yürütülür.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-423-558a4d9c7ea7.png" width="200" />
</div>


#### 6.2.1 Özel sahne oluşturma

Her Hub için en fazla **64** özel sahne oluşturabilirsiniz.

1. “![Scene](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Scene.png)” (Sahne) sayfasına gidin ve özel sahne eklemek için **+** simgesine dokunun.
2. “![scene icon](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/scene%20icon.png)” simgesine dokunarak istediğiniz simgeyi seçin ve sahneye bir ad verin.

#### 6.2.2 Tetikleme koşulu ekleme

**3** tür tetikleme koşulu vardır.

- **Elle tetikleme**

  Elle tetikleme sahneyi tek dokunuşla çalıştırır. Örneğin birkaç yapılandırma adımından sonra sahne düğmesine dokunarak farklı odalardaki ışıkları Akıllı Röle üzerinden açabilirsiniz.

  > ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — *Elle tetiklemeyi seçerseniz başka koşul seçemezsiniz.*

- **Zamanlanmış yürütme**

  Çalışma zamanını (gün / saat / dakika) seçebilirsiniz. 

  *Örneğin bir elektrikli cihazın bağlı olduğu Akıllı Prizi her sabah saat 7:00’de açacak bir koşul ayarlayabilirsiniz.*

- **Akıllı cihaz**

  Bir cihazın durum değişikliği tetikleme koşulu olabilir. Desteklenen cihazlar aşağıdaki tabloda verilmiştir. 

  | **Cihaz türü**                | **Desteklenen tetikleme koşulu**                              |
  | ------------------------------ | ------------------------------------------------------------ |
  | Duman Dedektörü                 | ● Duman alarmı tetiklendi<br />● Duman alarmı normale döndü         |
  | Kapı ve Pencere Sensörü             | ● Kapı açıldı<br />● Kapı kapandı                             |
  | PIR Sensörü                     | ● PIR Sensörü tetiklendi<br />● PIR Sensörü normale döndü            |
  | Panik Butonu                   | ● Panik Butonuna basıldı                                       |
  | Su Kaçağı Dedektörü            | ● Su kaçağı algılandı<br />● Su kaçağı durumu normale döndü             |
  | Sıcaklık ve Nem Sensörü | ● Sıcaklık ≤ <br />● Sıcaklık ≥ <br />● Nem ≤ <br />● Nem ≥ <br />● xx ≤ Sıcaklık ≤ xx ℃/℉<br />● xx ≤ Nem ≤ xx |
  | Tuş Takımı                         | ● Yangın alarmı<br />● Tıbbi alarm<br />● Panik alarmı         |

> **Not** 
>
> - Zamanlanmış yürütme ve Akıllı cihaz seçeneklerini kullanırken bir sahneye en fazla **8** tetikleme koşulu ekleyebilirsiniz.
> - Birden fazla koşul varsa **Herhangi bir koşul karşılandığında** veya **Tüm koşullar karşılandığında** kuralını seçebilirsiniz.



#### 6.2.3 Yürütülecek görev ekleme

**3** görev türü vardır.

- **Akıllı cihaz**

  Görev bir cihazın durumunu değiştirebilir. Desteklenen cihazlar aşağıdaki tabloda verilmiştir. 

  | **Cihaz türü**        | **Desteklenen tetikleme koşulu**                              |
  | ---------------------- | ------------------------------------------------------------ |
  | Akıllı Röle                  | ● Aç<br />● Kapat<br />● Durumu tersine çevir (Aç/Kapat) |
  | Duvar Anahtarı            | ● Aç<br />● Kapat<br />● Durumu tersine çevir (Aç/Kapat) |
  | Akıllı Priz             | ● Aç<br />● Kapat<br />● Durumu tersine çevir (Aç/Kapat) |
  | İç Mekan Sireni / Dış Mekan Sireni | ● Ses<br />● Işık<br />● Ses ve ışık                    |

  Koşullardan biri Akıllı cihaz ise **Geçerlilik süresini** de ayarlayabilirsiniz.

  - Tüm gün veya belirli bir zaman aralığı seçin. Belirli bir aralık seçerseniz başlangıç ve bitiş saatlerini ayarlayabilirsiniz. Bitiş saati ertesi gün olabilir.
  - Sahneyi her gün veya istediğiniz belirli bir gün çalışacak şekilde ayarlayabilirsiniz.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-426-02d671b881c7.png" width="200" />
</div>




- **Kurma**

  - Tetikleme koşullarından biri Elle tetikleme veya Zamanlanmış yürütme ise Kurma görevini seçebilirsiniz.
  - Evde kurma, Dışarıda kurma veya önceden yapılandırdığınız bir Özel kurma sahnesini seçebilirsiniz.

  *Örneğin tetikleme koşulu olarak sabah saat 8:00’i, görev olarak Dışarıda kurmayı seçebilirsiniz. Böylece evden çıkarken kurmayı unutsanız bile sistem otomatik olarak kurulur.*

- **Gecikmeli yürütme**

  Başka bir Akıllı cihaz veya Kurma görevinden önce bekleme süresi ayarlayabilirsiniz. 

  İki görev arasına örneğin bir dakikalık gecikme eklerseniz ikinci görev ilkinden bir dakika sonra yürütülür.

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** 
>
> - Gecikmeli yürütme sahnenin son görevi olamaz.
> - En fazla 59 dakika 59 saniye ayarlanabilir.

---



<br />

## Bölüm 7. Bildirim yönetimi {#charter-7-notification-management}

### 7.1 Bildirim türü

Gelen mesajlar `Mesajlar` sayfasında `Cihaz` ve `Paylaşım` olarak gruplandırılır. İçeriği değiştirmek için sayfanın üstündeki sekmelere dokunun.

#### 7.1.1 Cihaz

Sistemdeki cihazların durumu değiştiğinde bildirim oluşturulur. Aşağıda listelenen 5 türün her biri farklı bir simgeyle gösterilir.

|  **Bildirim türleri**  |                           **Simge**                           | **Tanım**                                               |
| :----------------------: | :----------------------------------------------------------: | ------------------------------------------------------------ |
|        **Alarm**         | ![alarm](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/alarm.png) | İzinsiz giriş, panik ve yangın alarmı gibi tüm sistem alarm bildirimleri |
|     **Arıza**      | ![Malfunction](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Malfunction.png) | Düşük pil, harici güç kesintisi ve hücresel bağlantı kaybı gibi tüm sistem arıza bildirimleri |
| **Arıza giderildi** | ![mal restore](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/mal%20restore.png) | Sistem arızalarının giderilip durumun normale döndüğünü belirten bildirimler             |
|        **Olay**         | ![event](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/event.png) | Hub’ın çevrimiçi, çevrimdışı veya güncelleniyor olması ve sahnenin otomatik tetiklenmesi gibi olağan bildirimler |
|      **İşlem**       | ![Operation](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Operation.png) | Kurma/devreden çıkarma, sahneyi veya otomasyon cihazını elle tetikleme ve çevre birimlerini etkinleştirme/devre dışı bırakma gibi sistem işlemleri |

#### 7.1.2 Paylaşım

Kullanıcı davetlerinden kaynaklanan bildirimlerdir. Yalnızca birisi sizinle Hub paylaştığında burada bildirim alır ve daveti kabul edebilirsiniz.



> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — *Uygulama yalnızca son bir ayın bildirimlerini saklar. Bir aydan eski kayıtlar silinir.*

<br />

### 7.2 Bildirim ayarları

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-431-eb3b234c4dc4.png" width="300" />
</div>


- ![Setting](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/Setting.png) Uygulama bildirimlerini almayı açın veya kapatın.
- ![image-20231222003205182](https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-432-d14e7967e8c5.png) Görüntülemek istediğiniz bildirimleri hızlıca seçin.
- ![image-20231222003247445](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/image-20231222003247445.png) Bildirimler için `Tümünü okundu işaretle` veya `Temizle` seçeneğini kullanın.

---



<br />

## Bölüm 8. Kurulum talimatları

### 8.1 Hub kurulumu

#### 8.1.1 Gürültü düzeyi

Kablosuz gürültü düzeyinin kabul edilebilir olduğunu doğrulamak için uygulamanın ayarlar sayfasındaki verileri kontrol edin. Hub ayrıntıları → `>` → `Kablosuz Gürültü Düzeyi` yolunu izleyin.

<div align="center">
  <img src="https://www.roombanker.com/wp-content/uploads/2026/12/roombanker-wiki-tr-img-434-17a0a65b8a81.png" width="250" />
</div>

#### 8.1.2 Dikkat edilecek noktalar

Hub’ı aşağıdaki yerlere **YERLEŞTİRMEYİN**.

- Bina dışına (açık havaya).
- Sinyali zayıflatan veya perdeleyen metal nesnelerin ya da aynaların yakınına veya içine.
- Radyo parazitinin yüksek olduğu yerlere.
- Radyo paraziti kaynaklarının yakınına, yönlendiriciye ve güç kablolarına 1 metreden daha yakın bir yere.
- Sıcaklığın ve nemin izin verilen sınırların dışında olduğu ortamlara. Önerilen sıcaklık -10 ile 45 °C, nem %30 ile %70 arasındadır.

<br />

### 8.2 Çevre birimi kurulumu

1. Dedektörün kurulum konumunu (iç/dış mekan) kontrol edin.
2. Pili kontrol edin. Uygulamada cihazın durumuna giderek pil seviyesine bakın. Pil azaldığında mesaj alırsınız.
3. LED göstergeyi kontrol edin. Dedektörün pili azaldığında Hub’daki **Arıza göstergesi** yanar.
4. Sinyal gücünü tekrar kontrol edin.

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — *Sinyal Gücü Testi ile kurulum yerini belirlemek için [Bölüm 4. Çevre birimi ayarları](#charter-4-peripheral-setting) bölümüne bakın.*

<br />Ayrıntılar için kullanım kılavuzuna bakın veya [Roombanker YouTube kanalını](https://www.youtube.com/@Roombanker) ziyaret edin.

> ![note](https://dusunprj.oss-us-west-1.aliyuncs.com/roombanker/User%20Manual/note.png)**Not** — *Kurulan çevre birimlerinin Yürüyüş testini geçmesi önerilir. Uygulama adımları için [Bölüm 2.10 Bakım](#255-maintenance) bölümüne bakın.*

---



<br />

## Bölüm 9. Bakım

### 9.1 Pil değişimi

- **Pil türünü belirleyin**

  Cihazın kullandığı pil türünü (ör. alkalin) belirleyin ve aynı türden bir yedek piliniz olduğundan emin olun.

- **Pil bölmesini bulun**

  Pil bölmesi genellikle cihazın arkasında veya altındadır. Gerekiyorsa cihazı kapattığınızdan emin olun.

- **Eski pili çıkarın**

  Eski pili güvenle çıkarmak için üreticinin talimatlarını izleyin. Bir mandalı kaydırmanız, kapağın vidalarını sökmeniz veya bir alet kullanmanız gerekebilir.

- **Eski pili uygun şekilde bertaraf edin**

  Eski pil şarj edilebiliyorsa veya tehlikeli madde içeriyorsa yerel düzenlemelere göre bertaraf edin. Birçok bölgede özel pil geri dönüşüm programları vardır.

- **Pilin yönünü kontrol edin**

  Pilin doğru yönde takılmasına dikkat edin. Pil bölmesinde genellikle doğru yerleşimi gösteren işaretler veya çizimler bulunur.

- **Yeni pili takın**

  Yeni pili doğru yönde olduğundan emin olarak bölmeye dikkatlice yerleştirin.

- **Pil bölmesini kapatıp sabitleyin**

  Cihazın tasarımına göre pil bölmesini kapatın veya sabitleyin. Üreticinin belirttiği kilitleme veya sızdırmazlık mekanizmalarını kullanın.

- **Cihazı açın ve test edin**

  Cihazı açın ve yeni pille doğru çalıştığını kontrol edin.

- **Gerekiyorsa şarj edin**

  Pil şarj edilebiliyorsa cihazı kullanmadan önce pilin tamamen şarj olduğundan emin olun.

