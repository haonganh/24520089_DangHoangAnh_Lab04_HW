# Photo gallery

Run `npm ci` and `npm run dev` in this directory, then open the address printed by Vite. Node.js 20.19 or later is required.

The sample uses three externally hosted Unsplash images and therefore requires an internet connection for the photos. The URL's `photoId` selects a photo. Other query parameters are preserved. An unknown ID displays a not-found message and leaves the gallery available.

Selecting a photo opens a native modal. Use the close button or Escape to close it. Focus returns to the initiating photo control when possible; a directly opened link returns focus to the gallery heading.
