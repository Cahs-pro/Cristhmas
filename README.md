# Christmas Tree Together 2027

## 1. Firebase
1. console.firebase.google.com → Add project.
2. Build → Realtime Database → Create (locked mode). Rules bölməsinə `rules.json` məzmununu yapışdırıb Publish edin.
3. Build → Authentication → Sign-in method → **Google** aktiv edin.
4. Project settings → Service accounts → Generate new private key (JSON). Bu faylı heç vaxt repoya qoymayın.

## 2. Vercel
`npm i -g vercel`, qovluqda `vercel` (və ya GitHub repo → Import; Framework: Other). Settings → Environment Variables:

| Ad | Haradan |
|---|---|
| FIREBASE_CLIENT_EMAIL | service account: client_email |
| FIREBASE_PRIVATE_KEY | service account: private_key (dırnaqsız) |
| ADMIN_UID | /admin-ə Google ilə girəndə görünən UID |

Sonra `vercel --prod` (və ya Redeploy).

Deploy-dan sonra: Authentication → Settings → **Authorized domains** → Vercel domeninizi əlavə edin (məs. `ad.vercel.app`).
`/admin`-də Google ilə daxil olun, UID-ni `ADMIN_UID`-ə yazıb Redeploy edin.

## 3. Admin (/admin)
Daxil olun → **İlkin qurma** (bir dəfə) → hər nəfər üçün **Kod** → kodu ona şəxsi DM ilə göndərin.
Qrupda yalnız sayt linkini paylaşın, kodları yox.
Kod bir dəfə işləyir. Telefon dəyişilərsə və ya brauzer təmizlənərsə, yeni kod yaradın.

## Test siyahısı (deploy-dan sonra)
İki cihazda giriş və yerləşdirmə; eyni kodun ikinci cihazda rədd edilməsi; refresh; PNG; hamı bəzəyəndə final; sonda Sıfırla.

3D model və teksturalar sizin ZIP-dəndir; paylaşmazdan əvvəl lisenziyasını yoxlayın.
