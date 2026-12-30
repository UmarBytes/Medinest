# MediNest app banane ki mukammal guide

30 December 2026 ko tayyar hui. Store ke qawaid badalte rehte hain, is liye app bhejne se pehle neeche diye links dobara dekh lein.

## 1. Pehle yeh faisle

| Sawal | Meri raye | Wajah |
| --- | --- | --- |
| Kis cheez se banayein? | **Expo (React Native) + TypeScript** | Ek code se Android aur iPhone dono. Website bhi React aur TypeScript mein hai |
| Kitni apps? | **Ek app**, login ke hisab se alag screens | Do apps ka matlab do dafa store ka kaam |
| Admin bhi app mein? | **Nahi**, admin website par rahe | Lambe forms aur lists computer par aasan hain |
| Database? | **Wahi Supabase** jo website ka hai | Mareez aur visits dono jagah ek jaise rahenge |
| Pehle kaunsa phone? | **Android**, phir iPhone | Aap ke Windows computer par test ho sakta hai |

## 2. App mein kya hoga

### Pehli release
| Kaun | Kya kar sakega |
| --- | --- |
| Bina login | Care ki darkhwast bhejna, call karna |
| Mareez | Agli aur pichli visits, visit report, apna medical record, password badalna |
| Nurse, caregiver, therapist, doctor | Apni visits, mareez ki history, call, raasta, visit complete karna |

### Doosri release
Mareez ki taraf se visit ki darkhwast, notifications, visit ka waqt badalna.

### Baad mein
Online payment, staff ki profile, photos, live location. Yeh pehli release mein na dalein, warna app late hogi.

## 3. Aap ko jo accounts chahiyein

> **Sab se pehle yeh karein, kyunke is mein waqt lagta hai.** Google Play health apps ke liye **Organization account** maangta hai, aur us ke liye company ka **D-U-N-S number** zaroori hai. Apple bhi healthcare apps company ke naam se maangta hai. Personal account se app reject ho sakti hai.

- [ ] D-U-N-S number, company ke naam par. Dun & Bradstreet se muft hai, kisi beech wale ko paise na dein
- [ ] Google Play Console, Organization account. Taqreeban 25 dollar, ek dafa
- [ ] Apple Developer Program, Organization. Taqreeban 99 dollar saal ke. iPhone ke liye hi chahiye
- [ ] [Expo](https://expo.dev) ka muft account
- [ ] Privacy policy ka asli page, website par

Company ka naam faisla karein: agar Innovorus app ka malik hai to sab accounts usi ke naam par hon.

## 4. Computer par kya install karna hai

Aap ke computer par Node 24, Git aur Java 17 pehle se hain. Sirf yeh chahiye:

1. [Android Studio](https://developer.android.com/studio), phir us mein **Android 17 (API 37)** ka SDK aur ek virtual phone.
2. Asli Android phone par test ke liye USB cable.

iPhone ki app Windows par nahi banti. Us ka build Expo ki cloud service (EAS) mein hoga, is liye Mac kharidna zaroori nahi.

## 5. Kaam ki tarteeb

Har step ke saath likha hai ke mujhe kya kehna hai. Ek step poora hone par hi agla shuru karein.

### Step 1: Backend ko app ke liye tayyar karna
Yeh design ke saath saath ho sakta hai.

- [ ] Nayi *publishable* key banana. **`sb_secret_` wali key app mein kabhi nahi jayegi**, kyunke app ke andar ki har cheez nikali ja sakti hai
- [ ] Login aur password ke rules app ke liye tayyar karna
- [ ] Admin panel mein enquiries dikhana, kyunke app se bhi enquiries aayengi
- [ ] Database ka backup, asli mareezon ka data dalne se pehle

> Mujhe likhein: **"App ka backend tayyar karo."**

### Step 2: Design
[STITCH-PROMPTS.md](STITCH-PROMPTS.md) ke prompts 1 se 6 istemal karein. Screens `app-design/screens` mein rakhein.

> Mujhe likhein: **"Screens aa gaye, app banana shuru karo."**

### Step 3: App ka dhancha
App `mobile` folder mein banegi, isi repository ke andar. Shuru karne ka command:

```powershell
npx create-expo-app@latest mobile --template default@sdk-58
```

| Kaam | Kya istemal hoga |
| --- | --- |
| Screens aur tabs | Expo Router |
| Database aur login | supabase-js, publishable key ke saath |
| Login mehfooz rakhna | Session encrypt karke, us ki chabi phone ke mehfooz hisse (SecureStore) mein |
| Google login | `@react-native-google-signin/google-signin` |
| Notifications | Expo Notifications (doosri release) |

Asli test **development build** par karein, Expo Go par nahi, kyunke Google login ko apna native code chahiye.

### Step 4: Login aur mareez ke screens
Login, pehla password badalna, Home, Visits, report, record, Account.

### Step 5: Staff ke screens
Visits ki list, mareez ki details, visit complete karna. Internet chala jaye to likha hua mitna nahi chahiye.

### Step 6: Care ki darkhwast
Yeh website wale `/api/enquiries` par hi jayegi, is liye naya backend nahi chahiye.

### Step 7: Test
- [ ] Mareez A ko mareez B ka kuch nazar nahi aata
- [ ] Nurse ko sirf apne mareez nazar aate hain
- [ ] Band kiya hua login foran kaam karna chhor deta hai
- [ ] Log out ke baad phone mein koi record nahi rehta
- [ ] Internet band, slow internet, chhota phone aur bara text
- [ ] TalkBack (screen reader) ke saath login aur visits
- [ ] Kam az kam ek asli nurse aur ek buzurg se istemal karwa kar dekhna

### Step 8: Store par bhejna
Neeche hissa 7 dekhein.

## 6. Mehfooz rakhne ke qawaid

1. App mein sirf Supabase ka address aur publishable key ho.
2. Kaun kya dekh sakta hai, yeh **database** tay kare, app nahi. Yeh rules ban chuke hain aur 72 tests pass kar chuke hain.
3. Notification mein beemari ya mareez ki maloomat na ho, sirf "Aap ki report tayyar hai".
4. Crash reports aur logs mein mareez ka data na jaye.
5. Test ke liye farzi mareez banayein, asli nahi.
6. GitHub ki UmarBytes wali repository public hai, is liye us mein koi key ya asli data na jaye.

## 7. Store ke qawaid

### Google Play
- [ ] Organization account aur D-U-N-S number ([qaida](https://support.google.com/googleplay/android-developer/answer/13634885))
- [ ] App **Android 16 (API 36)** ya us se naye ke liye bani ho ([qaida](https://support.google.com/googleplay/android-developer/answer/11926878))
- [ ] Health apps declaration form ([qaida](https://support.google.com/googleplay/android-developer/answer/14738291))
- [ ] Privacy policy ka link store par bhi aur app ke andar bhi. PDF nahi chalegi
- [ ] Description mein saaf likha ho ke yeh medical device nahi hai aur ilaj ya tashkhees nahi karti ([qaida](https://support.google.com/googleplay/android-developer/answer/16679511))
- [ ] Data safety form

Personal account par 12 logon se 14 din ka test bhi laazmi hota hai. Organization account par yeh shart nahi, magar chhota test phir bhi karein.

### Apple
Sab qawaid: [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/).

- [ ] App us company ke naam se ho jo yeh service deti hai (5.1.1)
- [ ] Google login rakhein to **Sign in with Apple** jaisa ek aur option bhi dena hoga (4.8). Aasan raasta: pehli iPhone release mein sirf email aur password
- [ ] Review karne walon ke liye test login dena, farzi mareez ke saath
- [ ] Account delete karne ka raasta. App mein account nahi bante, phir bhi yeh option rakhna behtar hai

### Payment, jab bhi aaye
Ghar par di gayi care ki payment Google ya Apple ke zariye nahi hoti. Card, JazzCash ya Easypaisa jaisa apna raasta istemal hoga.

## 8. Aap ka agla kaam

1. D-U-N-S number ke liye apply karein.
2. Stitch mein prompt 1 chalayein, aur design theek lage to 2 se 6.
3. Mujhe likhein: **"App ka backend tayyar karo."**

## Maloomat kahan se li

- [Expo SDK 58](https://expo.dev/changelog/sdk-58) aur [computer ki tayyari](https://docs.expo.dev/get-started/set-up-your-environment/)
- [Supabase ke saath Expo](https://docs.expo.dev/guides/using-supabase/) aur [Google login](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [DESIGN.md ka format](https://github.com/google-labs-code/design.md)
- Google Play aur Apple ke woh pages jin ke links upar diye hain

Developer accounts ki fees in sources se tasdeeq nahi hueen. Payment se pehle asal page par dekh lein.
