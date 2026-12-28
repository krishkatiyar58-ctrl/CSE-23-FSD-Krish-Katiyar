const form = document.getElementById("book-form");
const formTitle = document.getElementById("form-title");
const bookIdInput = document.getElementById("book-id");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const genreInput = document.getElementById("genre");
const yearInput = document.getElementById("year");
const statusInput = document.getElementById("status");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const feedback = document.getElementById("feedback");
const tbody = document.getElementById("books-tbody");
const bookCount = document.getElementById("book-count");
const searchInput = document.getElementById("search-input");

let allBooks = [];

function showFeedback(message, type = "success") {
  feedback.textContent = message;
  feedback.className = `feedback ${type}`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text ?? "");
  return div.innerHTML;
}

function resetForm() {
  form.reset();
  bookIdInput.value = "";
  formTitle.textContent = "Add New Book";
  submitBtn.textContent = "Add Book";
  cancelBtn.classList.add("hidden");
}

function renderBooks(books) {
  bookCount.textContent = books.length;
  if (books.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty">No matching books found.</td></tr>';
    return;
  }

  tbody.innerHTML = books
    .map(
      (book) => `
      <tr>
        <td>${book.id}</td>
        <td><strong>${escapeHtml(book.title)}</strong></td>
        <td>${escapeHtml(book.author)}</td>
        <td>${escapeHtml(book.genre)}</td>
        <td>${book.year}</td>
        <td>
          <span class="badge ${book.status === "Available" ? "available" : "issued"}">
            ${escapeHtml(book.status)}
          </span>
        </td>
        <td>
          <div class="action-cell">
            <button class="btn small edit" data-action="edit" data-id="${book.id}">Edit</button>
            <button class="btn small delete" data-action="delete" data-id="${book.id}">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function filterBooks() {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) return renderBooks(allBooks);
  const filtered = allBooks.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.genre.toLowerCase().includes(q)
  );
  renderBooks(filtered);
}

async function fetchBooks() {
  try {
    const res = await fetch("/books");
    if (!res.ok) throw new Error("Failed to fetch books");
    allBooks = await res.json();
    filterBooks();
  } catch (err) {
    showFeedback(err.message, "error");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = bookIdInput.value;
  const payload = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    genre: genreInput.value.trim() || "General",
    year: yearInput.value ? Number(yearInput.value) : new Date().getFullYear(),
    status: statusInput.value,
  };

  try {
    const res = await fetch(id ? `/books/${id}` : "/books", {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Operation failed");

    showFeedback(id ? "Book updated successfully!" : "Book added successfully!");
    resetForm();
    await fetchBooks();
  } catch (err) {
    showFeedback(err.message, "error");
  }
});

tbody.addEventListener("click", async (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;

  if (action === "edit") {
    const book = allBooks.find((b) => b.id === id);
    if (!book) return;
    bookIdInput.value = book.id;
    titleInput.value = book.title;
    authorInput.value = book.author;
    genreInput.value = book.genre;
    yearInput.value = book.year;
    statusInput.value = book.status;
    formTitle.textContent = `Edit Book #${book.id}`;
    submitBtn.textContent = "Update Book";
    cancelBtn.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (action === "delete") {
    try {
      const res = await fetch(`/books/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Delete failed");
      showFeedback("Book deleted successfully!");
      if (Number(bookIdInput.value) === id) resetForm();
      await fetchBooks();
    } catch (err) {
      showFeedback(err.message, "error");
    }
  }
});

cancelBtn.addEventListener("click", resetForm);
searchInput.addEventListener("input", filterBooks);

// Load initial books
fetchBooks();
