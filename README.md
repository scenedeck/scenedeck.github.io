# SceneDeck — live presentations

**https://scenedeck.github.io**

A static page (GitHub Pages) for presenting an HTML deck to many people at once.

## How to use it
1. **Host:** open the page, enter your name, pick a pointer color and load one or more `.html` files.
2. Click **Copy link** and share it (`…/?room=xxxx`). Don't share the plain address: whoever opens
   that becomes a host of a new room.
3. **Attendees:** open the link, enter their name and join.
4. The top bar shows who is presenting and who is connected; the presentation fills the rest.
5. Everything the presenter does is mirrored for everyone: slide changes (keyboard, buttons, dots),
   clicks, scrolling, language, and the pointer as a glowing circle in the chosen color.

## A mirror of the presenter's page
- Only the presenter runs the presentation. Everyone else gets a **mirror**: the presenter's page
  (its DOM) is copied once and then every change is sent as it happens — open windows, menus,
  panels, form values, scroll positions, language, anything the app shows.
- Viewers' copies run no script at all; they only display what the presenter has, so they can't
  drift out of sync. Anyone who joins, reloads or reconnects gets the current page right away.
- `<canvas>` content (2D or WebGL/3D) is pixels rather than page structure, so each canvas is sent
  as an image whenever it changes.
- Not mirrored: hover effects, text selection, and the inside of `<iframe>`s within the deck.

## Presentations with images, JSON and other files
- Drop the whole folder (or click **Choose the whole folder**). Relative links such as
  `img/logo.png` or `data/info.json` keep working: the files are served locally in the browser
  (a service worker), so nothing has to be uploaded to a server. Viewers receive only the files
  the mirror needs (images, CSS, fonts…); whoever presents receives everything. Large files are
  sent in pieces in the background without holding up the presentation.
- The folder's `index.html` is shown; without one, its top-level HTML.
- Only what a browser can use works: HTML, JS, CSS, JSON, images, fonts, audio, video, WASM…
  Desktop files such as `.dll` or `.exe` can't run in a browser.
- Absolute paths (`/img/x.png`, `C:\...`) and files outside the folder won't load.

## Host, presenters and access
- Whoever opens the plain address is the **host** (★). The host controls the room.
- **Several presentations:** load more than one HTML (or add them later with **+ Add HTML**).
  They show as tabs (only the presenter and the host see them); everyone sees the tab the
  presenter opens. Drag tabs to reorder them.
- When someone else starts presenting, the presentation starts fresh in their browser (its state
  lived in the previous presenter's browser).
- **Request to present:** an attendee clicks **✋ Request to present**; the host gets a card to
  **Let present** or **Decline**. The new presenter drives the slides and pointer, can add their own
  HTMLs and remove the ones they added, and can **Stop presenting** at any time.
- The host can always **Take back control**, or click anyone's name to **Make presenter**,
  **Stop presenting** or **Remove from room**.
- **🔒 Approve joins:** when on, each new person waits until the host clicks **Let in** or **Deny**.
  People who were removed or denied can't rejoin that session from the same browser.

## How it works
- No server of its own: browsers connect directly (WebRTC) through [PeerJS](https://peerjs.com).
  The host's tab is the hub: it relays the presenter's actions and sends every HTML to each attendee as they join.
- Attendees see an exact replica: the deck is rendered at the presenter's window size and scaled
  to fit their screen, so the layout and the pointer match.
- The deck's saved settings (for example its language) are copied from the presenter.
- The link stays the same in the same browser; "Generate a new link" creates another one.
- If the host reloads, attendees reconnect on their own. Attendees who close the tab drop off
  the list within seconds.

## HTML requirements
- A single HTML file, or a folder (see above). Fonts and libraries from a CDN work too.

## Limitations
- Some corporate networks block WebRTC without a TURN server; an attendee would then stay on
  "Waiting for presenter…".
- The HTML runs inside the page for everyone: only load, or let people present, content you trust.
- If the host closes the page the session ends for everyone.
