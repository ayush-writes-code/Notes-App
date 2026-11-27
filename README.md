# MyNotes

MyNotes is a small digital notebook for writing and finding notes in your browser. It uses vanilla HTML, CSS, and JavaScript. Notes are stored in the browser's LocalStorage, so they are available after a refresh in the same browser and location.

## Features

- Add a note with a title and description.
- View notes as cards with their creation dates.
- Edit notes using the same form and keep their original creation dates.
- Delete a note after confirming the choice.
- Search titles and descriptions as you type, regardless of capitalization.
- See guidance when the notebook is empty or a search has no matches.

## File structure

| File | Purpose |
| --- | --- |
| `index.html` | The note form, search field, and space for note cards. |
| `style.css` | The colors, card styles, and responsive layout. |
| `script.js` | Note actions, search, rendering, and LocalStorage. |
| `README.md` | Project overview and running instructions. |

## Run it

1. Keep the four files in the same folder.
2. Open `index.html` in a web browser.
3. Enter a title and description and select **Add note**. Refresh to see the saved note again.

If your browser restricts LocalStorage for local files, serve the folder over localhost. For example, if you already have Python 3, run `python3 -m http.server 8000` in the project folder and open `http://localhost:8000`. Continue using the same address to access the same notes.

## JavaScript to study

- `loadNotes()` and `saveNotes()` convert between the notes array and the JSON text stored in LocalStorage.
- `handleNoteSubmit()` reads the form and adds a new note or updates the one being edited.
- `startEditing()` and `resetForm()` switch the same form between edit and add mode.
- `renderNotes()` applies the search and updates the cards and empty state.
- `createNoteCard()` builds a card with `createElement()` and displays user input with `textContent`.
- `deleteNote()` asks for confirmation before removing a note.
