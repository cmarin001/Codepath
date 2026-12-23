# Translate book pages in the reader

**Why:** Spanish-speaking learners should follow the English books without leaving the lesson.

**Behaviour**
- A Translate toggle in the reader toolbar shows the current page in Spanish below the original. While it is on, turning the page translates the next one.
- Paragraphs stay separate. Lines set in a code font stay untranslated.
- The first use downloads the browser's language pack and shows progress.
- Pages without text and unsupported browsers get a clear message. The original stays readable.

**Constraints:** no book text leaves the device ("No PDF uploads"). Translations last until the book closes. `src/client` and `hosted/public` both ship it.

**Non-goals:** other languages, OCR, saved translations, translated PDF export.

**Approaches**
1. Page by page in the reader with PDF.js text and Chrome's on-device Translator. Picked: private, free, original stays visible.
2. Export a whole translated PDF. Slow, breaks layout, copies commercial books.
3. Online translation service. Works in every browser, but uploads book text and needs a key.

**Left to the builder:** paragraph and code detection rules.
