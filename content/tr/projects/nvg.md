---
description: Görüntü güçlendirici tüpü olmayan bir gece görüş cihazı. Raspberry Pi gürültülü kamera karelerini toplayıp gözün önündeki küçük yuvarlak ekranda gösteriyor.
---

![Sürüm 4.1, önden](/projects/nvg/worn-front.webp) ![Kart ve pil arkada](/projects/nvg/worn-back.webp)

Bu cihazda görüntü güçlendirici tüp yok. Raspberry Pi, F1.2 lensli bir kamerayı okuyor ve gözün önündeki 1,28 inçlik yuvarlak ekrana çiziyor. Karanlık bir odada o kameradan gelen tek kare neredeyse tamamen gürültü, o yüzden işin çoğu yazılımda.

<!-- compare -->

Program kafanın ne kadar döndüğünü ölçüyor, her yeni kareyi eskilerin üstüne oturtuyor ve toplamaya devam ediyor. Duran her şey, kafa dönerken bile birikiyor. Bir şeyin hareket ettiği yerde ise eski kareler bırakılıyor. Zor olan kısım bu: temiz bir görüntü elde etmenin en kolay yolu, içinden yürüyen insanı silmek.

Yukarıdaki sahne ve gürültü bu kameranın gerçek kaydı. Kafa hareketi ve yürüyen kişi benzetim, her sürüm aynı karelerle sınansın diye.

## Gövde

![Tüpün içi: lens, kamera, ekran, göz merceği](/projects/nvg/tube.webp) ![Aynı tüp, parça parça](/projects/nvg/tube-parts.webp)

Birbirinin aynası iki tüp bir alın plakasına asılıyor. Plakaya kafa bandı da kask kancaları da takılabiliyor. Raspberry Pi ve pil kafanın arkasında duruyor, öndeki ağırlığı dengeliyor.

Bütün kablolar kapaklı kanallarda yatıyor, hiçbirini delikten geçirmek gerekmiyor. Satın alınan parçalar, vidalar ve kablolar da modelin içinde. Böylece bir parçanın yerine gerçekten takılabildiğini basmadan önce görüyorum. Hesaba göre toplam 940 gram civarı, yani hafif değil.

## Şu an nerede

- **Masamda:** Raspberry Pi 4, kamera ve ekran, 0.5 sürümünü karanlık odada saniyede 15 kareyle çalıştırıyor.
- **Bilgisayarda:** Yukarıdaki görüntüyü çıkaran 0.6 sürümü gerçek kayıtlarla sınandı. Pi'de henüz çalışmadı.
- **Çizimde:** Bu gövde çizildi ama basılmadı. Tek tüplü önceki gövdenin bir kısmı basılı.
- **Sırada:** 0.6'yı Pi'de ölçmek, yarım metrelik kabloları denemek, sonra gece dışarıda takmak.
