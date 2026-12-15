Hey all! For full disclosure I built this in Claude (just the chatbot, not in Claude Code). I had used several different free/paid iPad lyrics apps, but couldn't seem to find one that ticked all my boxes. Here's a PWA that works in offline  mode, so that you can always have access to your songs. Feature suggestions are welcome but not guaranteed as this is a (very) casual project and no promises are made as to how long-term I will maintain it.

# Setlist: Changelog

An offline-first lyrics and chord-chart reader for iPad, installed as a PWA. Songs, setlists and annotations are stored on the device. Version numbers match the cache version in `sw.js`.

## v16: Clear of the status-bar blur
- The back and ⋯ buttons in song view sit lower, level with (or just below) the titles on the Songs and Setlists screens.
- PDFs and typed lyrics start 10 pixels lower so the first line clears the blur. Existing pen strokes and notes stay aligned with the page.

## v15: Song fade-in polish
- The song view now sits above the pinned header, so the Songs / Setlists / Tags / Sort / New song buttons are covered by the fading-in song at the same moment as the list, instead of lingering.
- Possible fix for the dark line on the right edge when opening a song: scrolling is kept switched off until the song is fully visible, so iPadOS no longer flashes its scroll indicator, and PDF pages are now always exactly the screen's width.
- **Sort** moved between Setlists and Tags, so selected tag chips sit right beside the Tags button.

## v14: Sorting, steadier reordering, replace PDF
- **Sort** button next to Tags on the Songs screen: by name (numbers sort properly, so 2 comes before 10) or date added, each ascending or descending. Your choice is remembered.
- **Drag to reorder** in setlists rewritten: the rows no longer jitter or lock up, including when songs have different heights, and the drag always finishes cleanly.
- **Replace PDF…** in a PDF song's ⋯ menu swaps in a new PDF while keeping the title, tags, setlist places and notes.
- Opening a song: the song view stays completely hidden until the song has loaded, then fades in softly (no more sliver on the right edge).
- Tags now disappear automatically when no song uses them, and **+ New tag…** was removed from the top Tags dropdown. It remains in the Add tags menus and the tag field when editing a song.

## v13: Menus and feedback
- **Add tags** (Select mode and swipe-left on a song) now opens a pop-up menu like **Add to setlist**: tap an existing tag, or **+ New tag…**.
- **Cancel** button added to the Select mode bar, next to Delete.
- The back and ⋯ buttons in song view now use the theme's button style (rounded square, selected-button colours) in every theme and mode.
- Tapping a song or setlist row now gives press feedback (the row highlights).
- Naming a new setlist (from **+ New**, from either Add to setlist menu) and renaming a setlist now use a small pop-up next to the button instead of the system dialog.
- **+ New tag…** added to the Tags dropdown at the top of the Songs list. New tags are kept even before any song uses them.

## v12: Reliable updates
- Fixes updates not appearing on the iPad after uploading a new version: the app now downloads fresh copies straight from the server when it updates, instead of possibly re-saving the old ones from the browser's cache.
- Each launch now also quietly checks for newer files and uses them on the next launch, even if the version number wasn't changed.
- The app reloads itself when an update finishes installing (unless a song is open).
- The version number is shown at the bottom of the settings menu (⋯ on the main screens).

## v11: Swipe action styling
- The **+ Setlist**, **+ Tags** and **Delete** buttons revealed by swiping a song now match the other buttons (rounded corners, subtle fill, theme-coloured text) in every theme and mode. Delete stays red.

## v10: Scrollbars, setlists and list improvements
- The right-hand scroll indicator now only appears when a song is taller than the screen and actually scrolls. Songs that fit don't scroll or bounce, and the page behind never shows a scrollbar while a song is open.
- **+ New setlist…** is now the first option in both "Add to setlist" menus (single song and batch select). It asks for a name, creates the setlist, and adds the song or selected songs to it.

## v9: Theme buttons and song view
- Forest and Ember now follow Classic's look in both light and dark: unselected buttons are subtle, and only the selected view or setting is fully coloured (dark forest green in Forest, terracotta in Ember).
- The song and setlist lists are fully hidden while a song is open, so nothing shows behind the page when scrolling or bouncing at the top or bottom. Scrolling a song no longer scrolls the list behind it.

## v8: Header polish
- Main screens sit a little lower so the title and buttons clear the iPad's status-bar blur.
- Header title is bottom-aligned with the buttons beside it.
- The empty Songs screen now shows a working "+ New song" button instead of text pointing to a button that wasn't there, and says "No matching songs." when a search or tag filter has no results.

## v7: Faster swiping
- The songs before and after the one you are reading are now rendered in the background, so a swipe starts instantly instead of waiting for the next PDF to draw.
- Very long PDFs (more than 4 pages) are not pre-rendered, to save memory; they load on demand as before.
- Pages are rebuilt automatically if the screen width changes (for example when rotating the iPad).

## v6: Batch select
- **Select** button on the Songs screen: tap songs to tick them, or **All** to tick everything currently showing (works with search and tag filters).
- Bottom action bar for the selected songs: **Add tags**, **Add to setlist**, **Delete**.
- Menus opened near the bottom of the screen now pop up above their button.

## v5: Setlists, reordering, gapless swipe
- "Playlists" renamed to **Setlists** throughout the app.
- **Drag to reorder** songs inside a setlist using the ≡ handle. Order saves automatically and drives swipe order.
- **Gapless swiping:** the next song loads alongside the current one and both slide together, with no blank gap.

## v4: Menus, tags, settings, themes
- Song options (⋯) now open as a popover anchored to the button instead of a bottom sheet.
- **Tags dropdown** on the same row as Songs / Setlists. Multi-select, and a song must have all selected tags. Selected tags show as removable chips.
- **Tag picker** when adding or editing tags and when importing PDFs: existing tags are listed and narrow as you type, and new tags can be created.
- **Edit song** is a single screen (title, artist, tags, and lyrics for typed songs).
- Quick slide transition between songs (replaced the fade).
- **Settings menu** (⋯ on the main screens): appearance (Auto / Light / Dark), theme, font, song text size, interface size, and PDF dark-mode inversion.
- Larger, higher-contrast back and ⋯ buttons in song view, scaling with interface size.
- **Fonts:** System (San Francisco), Inter, Atkinson Hyperlegible, Literata, Lexend (all open-source except the system font).
- **Themes**, each with light and dark: Classic, Forest (dark green buttons), Ember.

## v3: Annotations and PDF-to-text
- **Annotate** any song: pen, highlighter, text notes, eraser, undo, and a Scroll mode to move around while annotating. Notes are stored separately from the songs.
- **Convert to editable text** (PDF songs): extracts the text, keeps chord spacing in a monospace font, and opens the editor so it can be reviewed before saving as a new song.

## v2: Dark mode and typed lyrics
- Light and dark mode, with PDF pages inverted in dark mode (switchable).
- **New song** asks each time: import PDF(s) or write lyrics. Typed songs show as large wrapped text and can be edited.

## v1: First build
- Offline PWA: caches the app and pdf.js, stores songs in the browser's database.
- Songs list with search and tag filters; playlists view.
- Import PDFs (multiple at once); songs open full screen with tap-to-show back and options controls.
- Swipe left/right to move between songs in the current list.
- Screen stays on while the app is open.
- Share a song file, or share a playlist as a small file listing titles only (no PDFs); import matches titles against songs on the device and reports any missing.

## Known limitations
- Songs, tags, setlists and annotations live only on the device. Keep original PDFs in Files, Drive or Nextcloud.
- Annotations are not included when sharing a song or setlist.
- On typed songs, changing the font or text size moves the text but not the notes drawn on it.
- A new font downloads the first time it is selected, so choose it while online.

## Shelved ideas
- Full-library backup: Export / Import all songs, typed lyrics, tags, setlists and annotations as one file.
- Saved zoom level per song.
- Sync PDFs from Google Drive or Nextcloud.
- Home-screen icon.
