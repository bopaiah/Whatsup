# Whatsup - WhatsApp Redirection PWA

**Whatsup** is a simple and efficient Progressive Web App (PWA) that allows you to send WhatsApp messages to any number without saving it to your contacts first.

> Tired of saving strangers number in contact to send WhatsApp message? Try this: https://bit.ly/3QSJDph

## Live Demo
[Open Web App](https://s3.amazonaws.com/prajnatech/pwa/index.html)

## Features

*   **Direct Message**: Open a WhatsApp chat with a phone number instantly.
*   **No Contact Saving**: Ideal for one-time messages to delivery couriers, cab drivers, or temporary contacts.
*   **PWA Support**: Installable on your device for quick access (Add to Home Screen).
*   **Offline Capable**: Works offline thanks to Service Worker caching.
*   **Smart Parsing**: Automatically handles `+91` prefixes and strips whitespace from input.

## How to Use

1.  Open the application.
2.  Enter the phone number in the input field.
3.  Click **"Open in WhatsApp"**.
4.  You will be redirected to the WhatsApp chat for that number.

## Installation (PWA)

To install **Whatsup** as an app on your device:

1.  Open the web page in your browser (e.g., Chrome, Safari).
2.  Tap the **Share** button (iOS) or the **Menu** button (Android/Desktop).
3.  Select **"Add to Home Screen"** or **"Install App"**.

## Development

The project consists of standard HTML, CSS, and vanilla JavaScript.

### Project Structure

*   `index.html`: Main application entry point.
*   `whatsup.css`: Styling for the application.
*   `bopsutils.js`: Utility functions and version checking.
*   `serviceworker.js`: Service Worker for PWA offline support and caching.
*   `manifest.json`: PWA manifest file.
*   `start.sh`: Helper script to start a local development server using Python.

### Running Locally

You can run the project locally using Python's built-in HTTP server:

```bash
./start.sh
# Or manually:
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Author

**Bopaiah Mekerira**
