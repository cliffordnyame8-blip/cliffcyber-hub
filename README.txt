# CliffCyber Hub

A mobile-friendly personal link hub with public/private labels, link editing, deletion, search, and JSON backup import/export. The supplied Google Drive folder is built into the homepage.

## Try it
Open `index.html` in a modern browser.

## Important privacy and publishing note
This first version stores saved links in the browser's local storage. The Public/Private setting controls how the links are displayed in this browser; it is **not secure authentication**, and it does not sync links to other devices or publish them to other visitors. Anyone with access to this browser profile can inspect its stored data.

To make the Public links visible to all website visitors while keeping Private links truly private across devices, the site needs hosting plus a backend with user sign-in and database security (for example, Supabase). Do not put passwords, confidential documents, or sensitive URLs in this demo.

## Publish the site
Upload the contents of this folder to a static host such as GitHub Pages or Netlify. For real multi-device public/private management, configure a backend and authentication before using it for private data.


## Install it like an app (PWA)
This site now includes a web app manifest, standard 192px/512px icons, a service worker, offline caching, and an install button. It must be published to an HTTPS web host before Chrome can install it as an app. Once hosted, open the site in Chrome on Android and tap the Install button (or Chrome menu > Install app / Add to Home screen).
