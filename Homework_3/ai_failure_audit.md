# AI Failure Audit

The following issues were found in the gallery code and reproduced in Chrome headless against the local Vite server. Each fix was checked again in the same browser.

## 1. Keyboard focus outline was clipped

- **How it was found:** Pressed Tab to focus the first photo button and inspected computed styles. The button had a 3px outward outline with a 3px offset, while its parent used `overflow: hidden`, clipping the outline.
- **Fix:** Move the photo-button focus outline inside the card with a negative offset. Other controls keep their existing focus style.
- **Verification:** Repeated keyboard focus and checked that the computed outline offset is `-4px`, placing the outline inside the clipping boundary.

## 2. Back reopened a photo just closed

- **How it was found:** Opened a photo from the gallery, closed it, and invoked browser Back. The URL returned to `?photoId=forest` and the dialog reopened because closing had pushed another history entry.
- **Fix:** Removing `photoId` on close replaces the current history entry. Opening a photo still creates a history entry, and unrelated parameters remain intact.
- **Verification:** Repeated the flow from a URL containing `?foo=bar`. After closing and going Back, the dialog stayed closed and the unrelated parameter was preserved.

## 3. Modal image aspect ratio was distorted

- **How it was found:** Opened the forest image and inspected its intrinsic and rendered dimensions in Chrome. The image's intrinsic dimensions were 1200×800, while hardcoded 1200×900 element dimensions and viewport constraints produced a rendered size of approximately 667×329.
- **Fix:** Remove the incorrect fixed dimensions from the full-size modal image and let its intrinsic aspect ratio determine its size within the existing maximum width and height.
- **Verification:** Loaded the modal image again and compared its rendered width-to-height ratio with its intrinsic ratio. The ratios differed by less than 0.02.
