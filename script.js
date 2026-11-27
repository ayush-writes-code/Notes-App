const storageKey = "mynotes";
const noteForm = document.querySelector("#note-form");
const titleInput = document.querySelector("#note-title");
const descriptionInput = document.querySelector("#note-description");
const searchInput = document.querySelector("#note-search");
const formHeading = document.querySelector("#form-heading");
const saveButton = document.querySelector("#save-button");
const cancelButton = document.querySelector("#cancel-button");
const formMessage = document.querySelector("#form-message");
const noteList = document.querySelector("#note-list");
const emptyState = document.querySelector("#empty-state");

let notes = loadNotes();
let editingNote = null;

function loadNotes() {
  try {
    const savedNotes = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(savedNotes) ? savedNotes : [];
  } catch {
    formMessage.textContent = "Saved notes could not be loaded.";
    return [];
  }
}

function saveNotes(updatedNotes) {
  // Update the list only after the browser saves the new version.
  try {
    localStorage.setItem(storageKey, JSON.stringify(updatedNotes));
    notes = updatedNotes;
    return true;
  } catch {
    formMessage.textContent = "The change could not be saved. Check your browser's storage settings.";
    return false;
  }
}

function renderNotes() {
  const searchText = searchInput.value.trim().toLowerCase();
  const matchingNotes = notes.filter(function (note) {
    return note.title.toLowerCase().includes(searchText)
      || note.description.toLowerCase().includes(searchText);
  });

  noteList.textContent = "";
  emptyState.hidden = matchingNotes.length > 0;

  if (notes.length === 0) {
    emptyState.textContent = "You have no notes yet. Use the form to add your first note.";
  } else if (matchingNotes.length === 0) {
    emptyState.textContent = "No notes match your search. Try a different word or clear the search.";
  } else {
    emptyState.textContent = "";
  }

  matchingNotes.forEach(function (note) {
    noteList.append(createNoteCard(note));
  });
}

function createNoteCard(note) {
  const card = document.createElement("article");
  card.className = "note-card";

  // Display user input as plain text so it cannot become HTML.
  const title = document.createElement("h3");
  title.textContent = note.title;

  const description = document.createElement("p");
  description.className = "note-description";
  description.textContent = note.description;

  const dateLine = document.createElement("p");
  dateLine.className = "note-date";
  const date = document.createElement("time");
  date.dateTime = note.createdAt;
  date.textContent = new Date(note.createdAt).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
  dateLine.append("Created ", date);

  const actions = document.createElement("div");
  actions.className = "actions";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.textContent = "Edit";
  editButton.setAttribute("aria-label", "Edit " + note.title);
  editButton.addEventListener("click", function () {
    startEditing(note);
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", "Delete " + note.title);
  deleteButton.addEventListener("click", function () {
    deleteNote(note);
  });

  actions.append(editButton, deleteButton);
  card.append(title, description, dateLine, actions);
  return card;
}

function startEditing(note) {
  editingNote = note;
  titleInput.value = note.title;
  descriptionInput.value = note.description;
  formHeading.textContent = "Edit note";
  saveButton.textContent = "Save changes";
  cancelButton.hidden = false;
  formMessage.textContent = "";
  titleInput.focus();
}

function resetForm() {
  editingNote = null;
  noteForm.reset();
  formHeading.textContent = "Add a note";
  saveButton.textContent = "Add note";
  cancelButton.hidden = true;
  formMessage.textContent = "";
}

function handleNoteSubmit(event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!title || !description) {
    formMessage.textContent = "Enter both a title and a description.";
    if (!title) {
      titleInput.focus();
    } else {
      descriptionInput.focus();
    }
    return;
  }

  const updatedNotes = notes.slice();
  if (editingNote) {
    // Replace the note in place and keep its original creation date.
    const noteIndex = notes.indexOf(editingNote);
    updatedNotes[noteIndex] = { title, description, createdAt: editingNote.createdAt };
  } else {
    updatedNotes.unshift({ title, description, createdAt: new Date().toISOString() });
  }

  if (saveNotes(updatedNotes)) {
    resetForm();
    renderNotes();
  }
}

function deleteNote(note) {
  if (!window.confirm('Delete "' + note.title + '"?')) {
    return;
  }

  const updatedNotes = notes.filter(function (savedNote) {
    return savedNote !== note;
  });

  formMessage.textContent = "";
  if (saveNotes(updatedNotes)) {
    if (editingNote === note) {
      resetForm();
    }
    renderNotes();
  }
}

noteForm.addEventListener("submit", handleNoteSubmit);
cancelButton.addEventListener("click", function () {
  resetForm();
  titleInput.focus();
});
searchInput.addEventListener("input", renderNotes);

renderNotes();
