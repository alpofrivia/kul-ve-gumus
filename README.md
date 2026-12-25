# Kül ve Gümüş — Android Port & Cross-Save

Bu özel depo, **Kül ve Gümüş** oyununu Capacitor ile **yatay (landscape)** Android APK olarak derler ve Cloudflare Workers + KV ile ücretsiz (\$0) Android ↔ PC bulut kayıt eşlemesi sunar.

## Güncel APK İndirme
- Sağdaki **Releases** bölümündeki **`latest-apk`** sürümünden `kul-ve-gumus-android.apk` dosyasını indirip doğrudan Android cihazına kurabilirsin.

## Güncelleme Yayınlama
```bash
node scripts/gh-push.mjs "Güncelleme açıklaması"
```
`main` dalına yapılan her push otomatik olarak GitHub Actions ile yeni APK derler ve `latest-apk` sürümünü günceller.
