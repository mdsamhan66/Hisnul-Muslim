
# Hisnul Muslim – Fortress of the Muslim

A free Progressive Web App (PWA) for reading and listening to daily Islamic supplications from Hisnul Muslim.

## Features

- Arabic supplications
- Roman Arabic transliteration
- Urdu translation
- Roman Urdu translation
- English translation
- Arabic audio recitations
- Search supplications
- Browse by category
- Save favourite duas
- Personal repetition counter
- Share supplications
- Installable on Android devices
- Offline access after the required files are cached

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Progressive Web App (PWA)
- Service Workers
- JSON
- Git and GitHub

## Project Structure

```text
HisnulMuslim/
│
├── audio/
│   ├── Audio recordings
│   ├── README.txt
│   └── manifest.json
│
├── data/
│   ├── duas.json
│   └── catalogue.json
│
├── icons/
│   └── icon.svg
│
├── index.html
├── style.css
├── app.js
├── manifest.json
├── service-worker.js
└── README.md
```

## Run Locally

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run:

```bash
python -m http.server 8000
```

4. Open this address in your browser:

http://127.0.0.1:8000

## Audio and Data Attribution

Audio recordings and editorial dataset material are from OpenDua.

OpenDua dataset v0.0.5 (https://opendua.org), by Ihsan Labs at the Human Development Fund.

Based on Hisn al-Muslim by Sa'id ibn Ali ibn Wahf al-Qahtani.

OpenDua editorial text, dataset structure and the recitation by Muhammad Jumah are licensed under CC BY 4.0.

OpenDua makes no ownership claim over the underlying religious texts.

Recitation by Muhammad Jumah for OpenDua.

## Licence

This project uses OpenDua material under its applicable CC BY 4.0 licence. Other project code and materials retain their respective ownership and licences.
