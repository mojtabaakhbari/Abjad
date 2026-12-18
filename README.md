# ابجد (Abjad)

یک اپلیکیشن اندروید ساخته‌شده با React Native برای محاسبه **مقدار عددی ابجد** حروف فارسی و عربی و انجام محاسبات مرحله‌ای **بطن حروف** با دقت محاسباتی نامحدود (`BigInt`).

> **نکته سازگاری:** این پروژه در اوایل سال ۱۴۰۳ (مارس ۲۰۲۴) با **React Native 0.73.4** و ماژول‌های **Expo SDK 50** نوشته شده است. برای ساخت بدون خطای APK، لطفاً نسخه‌های پیشنهادی ابزارها در بخش [پیش‌نیازها](#پیشنیازها) را رعایت کنید.

---

## امکانات

- **ورودی انعطاف‌پذیر متن:** امکان وارد کردن مستقیم متن فارسی/عربی (تا ۵٬۰۰۰٬۰۰۰ کاراکتر) یا انتخاب و بارگذاری فایل متنی (`.txt`) از حافظه دستگاه.
- **محاسبه چندمرحله‌ای بطن حروف:** گسترش تکرارشونده هر حرف به معادل نوشتاری ابجد آن (مثلاً `ا` ← `الف`، `ب` ← `با`) تا هر شماره بطن دلخواه، با استفاده از `BigInt` برای جلوگیری از سرریز عددی در بطن‌های بالا.
- **محاسبه فراوانی و مجموع ابجد:**
  - نمایش جدول کامل فراوانی حروف در یک پنجره (Modal) و کپی خودکار خروجی JSON آن در کلیپ‌بورد.
  - محاسبه مجموع عددی ابجد و تعداد کل حروف بطن نهایی.
- **کپی سریع نتایج:** دکمه‌های آماده برای کپی کردن **تعداد حروف**، **متن بطن** و **عدد ابجد بطن** در کلیپ‌بورد.
- **شخصی‌سازی جدول حروف:** با لمس هر حرف در صفحه‌کلید حروف داخل برنامه می‌توان معادل ابجد (نوشتاری) یا مقدار عددی آن را مشاهده یا ویرایش کرد.
- **مدیریت ابجدهای ذخیره‌شده:** امکان ذخیره تنظیمات سفارشی ابجد روی حافظه داخلی برنامه، انتخاب از میان ابجدهای ذخیره‌شده، و حذف آن‌ها (با بازگشت به حالت پیش‌فرض).

---

## فناوری‌های استفاده‌شده

- **فریم‌ورک اصلی:** React Native `0.73.4` و React `18.2.0`
- **کتابخانه‌ها و ماژول‌های کلیدی:**
  - `expo-file-system` و `expo-document-picker` — ذخیره پروفایل‌های ابجد و خواندن فایل‌های `.txt`
  - `expo-clipboard` — کپی نتایج در کلیپ‌بورد
  - `react-native-dialog` — پنجره‌های ورود اطلاعات (انتخاب بطن، ویرایش حروف و نام‌گذاری ابجد)
  - `react-native-modal-selector` — منوی انتخاب ابجدهای ذخیره‌شده
  - `react-native-toast-message` — نمایش پیام‌های وضعیت (Toast)
  - `expo-radio-button` — جابه‌جایی بین حالت ورود مستقیم متن و انتخاب فایل

---

## ساختار پروژه

```text
.
├── App.js              # کد اصلی رابط کاربری و منطق محاسبه ابجد و بطن
├── app.json            # تنظیمات برنامه (نام، نسخه، آیکون‌ها و شناسه پکیج اندروید)
├── babel.config.js     # تنظیمات Babel
├── eas.json            # پیکربندی بیلد
├── package.json        # وابستگی‌ها و اسکریپت‌های npm
├── package-lock.json   # قفل نسخه وابستگی‌ها
└── assets/             # آیکون‌ها، صفحه اسپلش و تصویر پس‌زمینه
```

---

## پیش‌نیازها

با توجه به استفاده پروژه از **React Native 0.73.4**، برای جلوگیری از خطاهای Gradle و Metro از نسخه‌های سازگار زیر استفاده کنید:

- **نسخه Node.js:** نسخه `18.x` یا `20.x` LTS (پیشنهاد می‌شود با `nvm` نصب شود)
- **ابزار npm:** همراه با Node.js
- **نسخه Java (JDK):** حتماً **JDK 17** (مورد نیاز React Native 0.73 و Gradle 8.3)
- **محیط Android Studio / Android SDK:**
  - پلتفرم **Android SDK 34**
  - ابزارهای `Build-Tools` و `Platform-Tools` (شامل `adb`)
  - تنظیم متغیرهای محیطی سیستم:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools
```

---

## نصب وابستگی‌ها

```bash
git clone https://github.com/mojtabaakhbari/Abjad.git
cd Abjad
npm ci
```

*(در صورتی که با نسخه جدیدتر `npm` خطای تداخل peer dependency مشاهده کردید، از دستور `npm install --legacy-peer-deps` استفاده کنید.)*

---

## راهنمای ساخت فایل APK (روش نیتیو اندروید با Gradle)

ساخت خروجی اندروید این پروژه به صورت محلی و نیتیو با **Gradle** (یا **Android Studio**) انجام می‌شود. از آنجا که پوشه `android/` در مخزن گیت ذخیره نشده، ابتدا یک‌بار آن را تولید کرده و سپس APK را می‌سازیم.

### ۱. تولید پوشه نیتیو `android/`

```bash
npx expo prebuild --platform android
```

این دستور پروژه نیتیو اندروید (پوشه `android/`) را همراه با نام برنامه، آیکون‌ها، صفحه اسپلش، شناسه پکیج و تمام ماژول‌های نیتیو تعریف‌شده در `package.json` می‌سازد.

### ۲. ساخت APK با Gradle

#### ساخت نسخه دیباگ (Debug APK) برای تست سریع

```bash
cd android
./gradlew assembleDebug
```

مسیر فایل خروجی:
```text
android/app/build/outputs/apk/debug/app-debug.apk
```

#### ساخت نسخه انتشار (Release APK)

```bash
cd android
./gradlew assembleRelease
```

*(در سیستم‌عامل ویندوز از دستور `gradlew.bat assembleRelease` استفاده کنید.)*

مسیر فایل خروجی:
```text
android/app/build/outputs/apk/release/app-release.apk
```

### ۳. روش جایگزین: ساخت با Android Studio

1. ابتدا دستور `npx expo prebuild --platform android` را برای تولید پوشه `android/` اجرا کنید.
2. پوشه `android/` را در **Android Studio** باز کنید.
3. صبر کنید تا همگام‌سازی Gradle به پایان برسد (اطمینان حاصل کنید Gradle JDK روی **JDK 17** تنظیم شده باشد).
4. از منوی بالا مسیر **Build → Build Bundle(s) / APK(s) → Build APK(s)** (یا برای نسخه امضاشده **Generate Signed Bundle / APK...**) را انتخاب کنید.

### ۴. امضای نسخه انتشار (اختیاری، برای انتشار عمومی)

به صورت پیش‌فرض، تنظیمات تولیدشده در `android/app/build.gradle` نسخه `release` را با کلید دیباگ (debug keystore) امضا می‌کند تا برای تست مستقیم روی گوشی قابل نصب باشد. برای انتشار عمومی، یک keystore اختصاصی بسازید:

```bash
keytool -genkeypair -v -storetype PKCS12 -keystore my-release-key.keystore \
  -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

فایل `my-release-key.keystore` را در مسیر `android/app/` قرار دهید، بخش `signingConfigs.release` را در `android/app/build.gradle` پیکربندی کنید (اطلاعات رمز را در `android/gradle.properties` نگه دارید و هرگز در گیت کامیت نکنید) و سپس دستور `./gradlew assembleRelease` را اجرا کنید.

### ۵. نصب مستقیم روی گوشی متصل

```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```
