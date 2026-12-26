<div align="center">

<img src="docs/banner.svg" width="100%" alt="Imaan: prayers, Quran, zikr and reflection">

### A quiet, private companion for your daily worship

[![Open Imaan](https://img.shields.io/badge/Open_Imaan-164F43?style=for-the-badge)](https://imaantracker.netlify.app/)
[![Take the tour](https://img.shields.io/badge/1_minute_tour-C9A24B?style=for-the-badge)](https://imaantracker.netlify.app/?tour=1)

![No ads](https://img.shields.io/badge/ads-none-success) ![Offline](https://img.shields.io/badge/works-offline-blue) ![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8) ![Languages](https://img.shields.io/badge/languages-English_%7C_اردو-orange)

</div>

## ✨ What you can do

| 🕌 Pray | 📖 Quran | 📿 Remember | 🌱 Grow |
|:--|:--|:--|:--|
| Prayer times, salah log, qibla, fasting | Mushaf, translations, hifz, khatam plan | Zikr counter, adhkar, duas | Journey and reflections |

<div align="center">
<img src="welcome/home.jpg" width="24%" alt="Home screen"> <img src="welcome/pray.jpg" width="24%" alt="Prayer screen"> <img src="welcome/quran.jpg" width="24%" alt="Quran screen"> <img src="welcome/zikr.jpg" width="24%" alt="Zikr screen">
</div>

## 🔒 Private by design
No account and no ads. Your records stay in your browser. The one outside request in the app's security policy is city search (Open-Meteo). See the [privacy policy](https://imaantracker.netlify.app/privacy.html).

## 📲 Install it
- **Android / desktop:** open the site, then choose **Install app** from the browser menu.
- **iPhone / iPad:** in Safari, tap **Share → Add to Home Screen**.

> Back up from inside the app before clearing browser data or changing phones.

## 🛠️ Run locally
No build step and no dependencies to install.
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
When you change app files, bump `VER` in `sw.js` so users get the update. If you edit an inline script, update its CSP hash in both `index.html` and `_headers`.

## 🤝 Contribute
Found a bug or a wrong translation in the interface? [Open an issue](../../issues). Please never edit the Quran text or fonts.

**If Imaan helps you, ⭐ star the repo and share it with someone. May it be sadaqah jariyah.**

## 📜 Credits and licences
- Quran text: [Tanzil Project](https://tanzil.net) (CC BY 3.0, verbatim, [notice](quran/NOTICE-tanzil.txt)).
- Indo-Pak text from [QUL](https://qul.tarteel.ai); font by [QuranWBW](https://www.quranwbw.com), used with prior permission for displaying Quran text only. The app stays free, with no ads. [Full credits](licences/QuranWBW-Readme.txt) · [conditions](licences/QuranWBW_PERMISSION.txt).
- Interface fonts: SIL Open Font License (see `fonts/`).
- Translations belong to their translators and are not covered by any licence on this code.
