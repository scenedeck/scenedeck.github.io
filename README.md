# SceneDeck — live presentations

**https://scenedeck.github.io**

A static page (GitHub Pages) for presenting an HTML deck to many people at once.

## How to use it
1. **Presenter:** open the page, enter your name, pick a pointer color and load your `.html`.
2. Click **Copy link** and share it (`…/?room=xxxx`). Don't share the plain address: whoever opens
   that becomes a presenter.
3. **Attendees:** open the link, enter their name and join.
4. The top bar shows who is presenting and who is connected; the presentation fills the rest.
5. Everything the presenter does is mirrored for everyone: slide changes (keyboard, buttons, dots),
   clicks, scrolling, language, and the pointer as a glowing circle in the chosen color.

## Host, presenters and access
- Whoever opens the plain address is the **host** (★). The host controls the room.
- **Several presentations:** load more than one HTML (or add them later with **+ Add HTML**).
  They show as tabs; everyone sees the tab the presenter opens.
- **Request to present:** an attendee clicks **✋ Request to present**; the host gets a card to
  **Let present** or **Decline**. The new presenter drives the slides and pointer, can add their own
  HTMLs and remove the ones they added, and can **Stop presenting** at any time.
- The host can always **Take back control**, or click anyone's name to **Make presenter**,
  **Stop presenting** or **Remove from room**.
- **🔒 Approve joins:** when on, each new person waits until the host clicks **Let in** or **Deny**.
  People who were removed or denied can't rejoin that session from the same browser.

## How it works
- No server of its own: browsers connect directly (WebRTC) through [PeerJS](https://peerjs.com).
  The presenter's tab is the host and sends the whole HTML to each attendee as they join.
- Attendees see an exact replica: the deck is rendered at the presenter's window size and scaled
  to fit their screen, so the layout and the pointer match.
- The deck's saved settings (for example its language) are copied from the presenter.
- The link stays the same in the same browser; "Generate a new link" creates another one.
- If the presenter reloads, attendees reconnect on their own. Attendees who close the tab drop off
  the list within seconds.

## HTML requirements
- A single file (inline CSS/JS, or fonts and libraries from a CDN). Relative paths to images or
  other files won't load: embed them as base64.
- Slide changes are detected automatically in decks that use `.slide.active`, `section.present`
  (reveal.js) or similar; for other decks the presenter's keystrokes are forwarded.

## Limitations
- The presenter must keep the page open for the whole session.
- Some corporate networks block WebRTC without a TURN server; an attendee would then stay on
  "Waiting for presenter…".
- The HTML runs inside the page for everyone: only load, or let people present, content you trust.
- If the host closes the page the session ends for everyone.
