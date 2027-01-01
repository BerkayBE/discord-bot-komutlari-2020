<p align="center"><img src="banner.svg" alt="Discord sohbetinde -yardım komutuna botun verdiği cevap" width="860"></p>

# 🤖 !BerkayBE__ Discord botu

Yazılıma merak saldığım 2020'den kalma Türkçe Discord bot komut dosyalarımın varlığını, GitHub hesabımı incelerken keşfettim. Çoğu geliştirici gibi ben de bu komutların olduğunu maalesef unutmuştum.

O zamanlardan kalma birçok Discord botu komut dosyası burada: moderasyon, kayıt, davet takibi, eğlence ve logo komutları var. Hâlâ kullanan varsa iyi kullanımlar! 🎉

> [!NOTE]
> Bu bir arşiv. Komutlar discord.js v11 ile yazıldı, bugün olduğu gibi çalışmaz. Ayrıntılar aşağıda.

## 📜 Komutlar

Toplam 84 komut dosyası var. Görmek istediğiniz başlığa tıklayın. 👇

<details open>
<summary><b>🔨 Moderasyon</b></summary>

| Komut | Ne yapar? |
| --- | --- |
| `ban`, `kick` | Üyeyi yasaklar ya da sunucudan atar |
| `jail` | Üyeyi belirtilen süre boyunca cezalı rolüne alır |
| `uyar`, `uyarılar`, `uyarı-sil` | Uyarı verir, gösterir, siler |
| `sil` | En fazla 100 mesajı toplu siler |
| `yavaşmod` | Kanala mesaj bekleme süresi koyar |
| `kapat`, `aç` | Kanalı yazmaya kapatır ya da açar |
| `gizle`, `gizle-kapat` | Kanalı gizler ya da yeniden gösterir |
| `bansay` | Yasaklanan üyeleri listeler |
| `reklam-tara` | Oyun durumunda davet linki olan üyeleri bulur |

</details>

<details>
<summary><b>⚙️ Sunucu ayarları</b></summary>

| Komut | Ne yapar? |
| --- | --- |
| `prefix`, `prefix-sıfırla` | Bot önekini değiştirir ya da sıfırlar |
| `otorol`, `ototag` | Yeni üyeler için rol ve tag ayarlar |
| `sayaç`, `sayaç-sıfırla` | Üye sayacının hedefini ve kanalını ayarlar |
| `mod-log-ayarla` | Log kanalını seçer |
| `reklam-engel`, `reklam-kick`, `rolkoruma`, `güvenlik` | Koruma ayarlarını kaydeder |
| `sa-as` | Selama otomatik cevabı açar ya da kapatır |
| `kayıt-kanal`, `kayıt-log`, `kayıt-rol` | Kayıt sistemini ayarlar |
| `panel-kur` | Üye sayılarını gösteren ses kanalları oluşturur |
| `emojikur` | Sunucuya hazır emojiler ekler |

</details>

<details>
<summary><b>📨 Davet takibi</b></summary>

`davetler`, `davet-kanal`, `davet-kanal-sıfırla`, `davet-ekle`, `davet-sil`, `davet-sıfırla`

</details>

<details>
<summary><b>🎉 Duyuru ve çekiliş</b></summary>

`duyuru`, `oylama`, `çekiliş`, `hızlıçek`, `sctanıt`, `sunucudavet`

</details>

<details>
<summary><b>🎮 Eğlence ve görsel</b></summary>

| Komut | Ne yapar? |
| --- | --- |
| `tkm`, `yazıtura`, `zarat` | Taş kağıt makas, yazı tura, zar |
| `wasted`, `pixel`, `zıtrenk` | Avatara efekt uygular |
| `altın`, `dinamik` | Yazıdan logo yapar |
| `random-pp` | Rastgele üye avatarları paylaşır |

</details>

<details>
<summary><b>ℹ️ Bilgi</b></summary>

`yardım`, `komutlar`, `i`, `profil`, `say`, `üyedurum`, `scbilgi`, `havadurumu`, `döviz`, `korona`, `afk`, `embed`, `bug`, `öneri`

</details>

💡 Yardım menüsü `-` önekini kullanıyor, örneğin `-yardım`. Önek `-prefix` ile değişiyor.

## 🛠️ Çalıştırmak isteyenler için

Bilginize, botu ayağa kaldırmak için şu parçaları sizin eklemeniz gerekiyor:

- 🚀 botu başlatan ve komutları yükleyen ana dosya
- ⚡ `events/ready.js` ve `events/message.js`
- 🔧 `ayarlar.json` ve `loglar.json`
- 📦 `package.json`
- 🖼️ görsel komutları için `x` klasörü

Dikkat etmeniz gerekenler:

- Discord, v11'i artık desteklemiyor. Komutları güncel discord.js sürümüne uyarlamanız gerekir.
- Otorol, sayaç, kayıt ve reklam engeli burada yalnızca ayarı kaydediyor. Asıl işi yapan olay kodları depoda yok.
- Bazı rol ve kanal ID'leri kodun içinde sabit yazılı, kendi sunucunuza göre değiştirin.

<details>
<summary><b>📦 Kullanılan paketler</b></summary>

`discord.js` (v11), `quick.db`, `jimp`, `ms`, `moment`, `moment-duration-format`, `request`, `snekfetch`, `node-superfetch`, `weather-js`, `tcmb-doviz`

</details>

## 💛 Teşekkürler

O zamanlar bu tarz bot komutlarında ve araştırmalarımızda büyük emeği olan geliştiriciler vardı. Bazı komutlar, onların paylaştığı kodlardan alındı.

Dosyalarda adı geçenler: **Fwhy Code**, **Kolgh Creations**, **Frenzy Code**, **Lord Creative**, **Yashinu**

Hepsine teşekkürler! 🙌
