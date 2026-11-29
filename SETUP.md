# Bachhrawan Swad: GitHub + Firebase Hosting setup (Step 1)

## Folder structure
```
bachhrawan-swad/
├─ firebase.json            hosting + firestore config
├─ .firebaserc              project id: bachhrawan-swad
├─ firestore.rules          security rules (sabse zaroori file)
├─ firestore.indexes.json   queries ke liye indexes
├─ .github/workflows/deploy.yml   GitHub push -> auto deploy
└─ public/                  poori website yahin
   ├─ index.html
   ├─ js/  firebase-config.js, app-config.js, firebase.js, auth.js, utils.js
   └─ admin/login.html
```

## Ek baar ka setup

1. **Tools:** Node.js install karo, phir terminal me
   `npm install -g firebase-tools` aur `firebase login`
2. **Admin account banao:** Firebase Console -> Authentication -> Sign-in method -> **Email/Password** ON karo.
   Users tab me "Add user" se admin ka email + strong password banao. Uska **User UID** copy karo.
3. **Admin ka darja do:** Firestore Database -> "Start collection" -> collection id `admins` ->
   Document ID = **wahi UID** -> ek field `role` (string) = `owner` -> Save.
   (Rules ke mutabik sirf isi collection me jiska UID hai wahi admin hai. Ye console ke bina koi nahi likh sakta.)
4. **GitHub par daalo:**
   ```
   git init
   git add .
   git commit -m "Step 1: foundation"
   git branch -M main
   git remote add origin https://github.com/<tumhara-username>/bachhrawan-swad.git
   git push -u origin main
   ```
5. **Auto-deploy jodo (sabse aasaan tareeka):** project folder me `firebase init hosting:github` chalao,
   repo ka naam do. Ye khud secret `FIREBASE_SERVICE_ACCOUNT_BACHHRAWAN_SWAD` bana dega.
   Agar wo naya workflow file bana de to meri `deploy.yml` rakho aur uski file hata do.
6. **Rules deploy:** `firebase deploy --only firestore:rules,firestore:indexes`
7. **Site deploy (pehli baar):** `firebase deploy --only hosting`, uske baad har `git push` apne aap deploy karega.
8. **Domain:** Hosting -> Add custom domain -> `bachhrawanswad.shop`.
   Authentication -> Settings -> Authorized domains me bhi yahi domain add karo.
9. **API key restrict karo:** Google Cloud Console -> APIs & Services -> Credentials -> Browser key ->
   HTTP referrers me sirf `bachhrawanswad.shop/*`, `*.web.app/*`, `*.firebaseapp.com/*`, `localhost/*`.

## Dhyan do (zaroori)
- **Rules deploy karte hi purane Blogger ke admin/udhaar/wallet pages kaam karna band kar denge**
  (kyunki wo bina login ke Firestore me likhte the). Isliye rules tab deploy karo jab naya site tayyar ho,
  ya rules wala step switch ke din karo. Data safe rahega, wahi Firebase project hai.
- Purana PIN ab kabhi use mat karna. Naya admin login Firebase Auth se hai.
- Local test: `firebase emulators:start` ya `firebase serve --only hosting`.
- Ye `firebase.json`/rules agar tumhare VS Code project me pehle se bane hain to unse compare karke merge kar lena.
