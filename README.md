<h1 align="center">
  <br>
  ⬇️ Classroom PDF Direct Downloader
  <br>
</h1>

<h4 align="center">A lightweight Chrome Extension that bypasses the Google Classroom preview window and forces direct PDF downloads.</h4>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.2-blue.svg?cacheSeconds=2592000" alt="Version">
  <img src="https://img.shields.io/badge/browser-Chrome-4285F4.svg?logo=google-chrome&logoColor=white" alt="Browser">
  <img src="https://img.shields.io/badge/manifest-v3-success.svg" alt="Manifest V3">
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#installation">Installation</a> •
  <a href="#how-it-works">How It Works</a> •
  <a href="#privacy--permissions">Privacy</a>
</p>

---

## ✨ Features

* **One-Click Downloads:** Adds a floating ⬇️ button directly next to PDF attachments.
* **Smart Account Detection:** Automatically identifies your active Google account (`authuser=X`) to prevent "403 Forbidden" errors for multi-account users.
* **Warning Bypass:** Skips Google Drive's "File too large to scan for viruses" HTML intercept page.
* **Auto-Naming:** Extracts the actual document name from Classroom so files don't download as `download.htm` or random ID strings.
* **Zero-Layout Interference:** Uses targeted DOM injection to avoid breaking Google Classroom's rigid UI.

## 🚀 Installation (Developer Mode)

Since this extension is not yet published to the Chrome Web Store, you can install it manually:

1. Download or clone this repository to a folder on your computer.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** using the toggle switch in the top right corner.
4. Click the **Load unpacked** button in the top left.
5. Select the folder containing the extension files.
6. Navigate to Google Classroom and refresh the page!

## 🛠️ How It Works

Google Classroom links typically point to a `/view` endpoint. This extension modifies the link structure to point to the `uc?export=download` endpoint. 

Because Google Classroom is a Single Page Application (SPA), the extension utilizes a fast-polling observer to detect new attachments dynamically loaded into the DOM without requiring a page refresh.

## 🔒 Privacy & Permissions

This extension runs entirely locally on your browser. 
* `*://classroom.google.com/*`: Required to inject the download buttons into the Classroom interface.
* `*://drive.google.com/*` & `*://*.googleusercontent.com/*`: Requested dynamically. Required to route the download request securely through your active Google session to retrieve the actual file stream.
