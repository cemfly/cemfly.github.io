---
description: Görüntü güçlendirici tüpü olmayan bir gece görüş cihazı. Raspberry Pi gürültülü kamera karelerini üst üste toplayıp gözün önündeki küçük yuvarlak ekrana veriyor.
---

![Sürüm 4.1, önden](/projects/nvg/worn-front.webp) ![Kart ve pil arkada](/projects/nvg/worn-back.webp)

Bu cihazda görüntü güçlendirici tüp yok. Raspberry Pi, F1.2 lensli bir kameradan görüntüyü alıp gözün önündeki 1,28 inçlik yuvarlak ekrana basıyor. Karanlık odada o kameradan gelen tek bir kare neredeyse baştan aşağı gürültü, o yüzden işin çoğu yazılımda.

<!-- compare -->

Program kafanın ne kadar döndüğünü ölçüyor, yeni gelen kareyi eskilerin üstüne oturtup toplamaya devam ediyor. Böylece duran her şey, kafa dönerken bile giderek netleşiyor. Hareket eden bir şey varsa orada eski kareleri atıyor. İşin zor yanı da bu: temiz görüntü almanın en kolay yolu, önünden yürüyüp geçen adamı silmek.

Yukarıdaki sahne de gürültü de bu kameranın gerçek kaydı. Kafa hareketi ve yürüyen kişi simülasyon; her sürümü birebir aynı karelerle deneyebilmek için böyle yaptım.

## Gövde

![Tüpün içi: lens, kamera, ekran, göz merceği](/projects/nvg/tube.webp) ![Aynı tüp, parçalarına ayrılmış](/projects/nvg/tube-parts.webp)

Birbirinin aynası iki tüp bir alın plakasına asılıyor. Plakaya kafa bandı da takılıyor, kask kancası da. Raspberry Pi ile pil kafanın arkasında durup öndeki ağırlığı dengeliyor.

Kabloların hepsi kapaklı kanallardan geçiyor, hiçbirini delikten sokmaya uğraşmıyorsun. Hazır aldığım parçaları, vidaları ve kabloları da modele çizdim. Böylece bir parça yerine giriyor mu, basmadan görüyorum. Hesapta hepsi 940 gram civarı, yani hafif değil.

## Şu an ne durumda

- **Masamda:** Raspberry Pi 4, kamera ve ekran 0.5 sürümüyle karanlık odada saniyede 15 kare çalışıyor.
- **Bilgisayarda:** Yukarıdaki görüntü 0.6 sürümünden. Gerçek kayıtlarla denedim ama Pi'de daha çalıştırmadım.
- **Çizimde:** Bu gövdenin çizimi bitti, baskısı yok. Tek tüplü eski gövdenin bir kısmını bastım.
- **Sırada:** 0.6'yı Pi'de ölçmek, yarım metrelik kabloları denemek, sonra da gece takıp dışarı çıkmak.
