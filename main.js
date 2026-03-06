// =================================
// Konstanta & Array
// =================================
const STORAGE_KEY = "BOOKSHELF_APPS";
let books = [];

// =================================
// Helper
// =================================
function generateId() {
  return +new Date();
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function loadData() {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (data) books = data;
}

// =================================
// Render Buku
// =================================
function renderBooks(filter = "") {
  const incompleteList = document.getElementById("incompleteBookList");
  const completeList = document.getElementById("completeBookList");

  incompleteList.innerHTML = "";
  completeList.innerHTML = "";

  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(filter.toLowerCase()),
  );

  for (const book of filteredBooks) {
    const bookEl = createBookElement(book);
    if (book.isComplete) completeList.appendChild(bookEl);
    else incompleteList.appendChild(bookEl);
  }
}

function createBookElement(book) {
  const container = document.createElement("div");
  container.className = "book-item";
  container.setAttribute("data-bookid", book.id);
  container.setAttribute("data-testid", "bookItem");

  // Info Buku
  const info = document.createElement("div");
  const title = document.createElement("h3");
  title.setAttribute("data-testid", "bookItemTitle");
  title.innerText = book.title;

  const author = document.createElement("p");
  author.setAttribute("data-testid", "bookItemAuthor");
  author.innerText = `Penulis: ${book.author}`;

  const year = document.createElement("p");
  year.setAttribute("data-testid", "bookItemYear");
  year.innerText = `Tahun: ${book.year}`;

  info.append(title, author, year);

  // Aksi Buku
  const actions = document.createElement("div");

  // Toggle Status
  const toggleBtn = document.createElement("button");
  toggleBtn.setAttribute("data-testid", "bookItemIsCompleteButton");
  toggleBtn.innerText = book.isComplete
    ? "Belum selesai dibaca"
    : "Selesai dibaca";
  toggleBtn.addEventListener("click", () => toggleBookStatus(book.id));

  // Hapus
  const deleteBtn = document.createElement("button");
  deleteBtn.setAttribute("data-testid", "bookItemDeleteButton");
  deleteBtn.innerText = "Hapus Buku";
  deleteBtn.addEventListener("click", () => deleteBook(book.id));

  // Edit
  const editBtn = document.createElement("button");
  editBtn.setAttribute("data-testid", "bookItemEditButton");
  editBtn.innerText = "Edit Buku";
  editBtn.addEventListener("click", () => editBook(book.id));

  actions.append(toggleBtn, deleteBtn, editBtn);

  container.append(info, actions);
  return container;
}

// =================================
// Aksi Buku
// =================================
function toggleBookStatus(id) {
  const book = books.find((b) => b.id === id);
  if (book) book.isComplete = !book.isComplete;
  saveData();
  renderBooks(document.getElementById("searchBookTitle").value);
}

function deleteBook(id) {
  books = books.filter((b) => b.id !== id);
  saveData();
  renderBooks(document.getElementById("searchBookTitle").value);
}

function editBook(id) {
  const book = books.find((b) => b.id === id);
  if (!book) return;

  document.getElementById("bookFormTitle").value = book.title;
  document.getElementById("bookFormAuthor").value = book.author;
  document.getElementById("bookFormYear").value = book.year;
  document.getElementById("bookFormIsComplete").checked = book.isComplete;
  document.getElementById("bookForm").setAttribute("data-edit-id", book.id);
}

// =================================
// Tambah / Update Buku
// =================================
document.getElementById("bookForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("bookFormTitle").value;
  const author = document.getElementById("bookFormAuthor").value;
  const year = Number(document.getElementById("bookFormYear").value);
  const isComplete = document.getElementById("bookFormIsComplete").checked;
  const editId = this.getAttribute("data-edit-id");

  if (editId) {
    const book = books.find((b) => b.id == editId);
    if (book) {
      book.title = title;
      book.author = author;
      book.year = year;
      book.isComplete = isComplete;
      this.removeAttribute("data-edit-id");
    }
  } else {
    books.push({ id: generateId(), title, author, year, isComplete });
  }

  saveData();
  renderBooks(document.getElementById("searchBookTitle").value);
  this.reset();
});

// =================================
// Pencarian Buku
// =================================
document.getElementById("searchBook").addEventListener("submit", function (e) {
  e.preventDefault();
  const query = document.getElementById("searchBookTitle").value;
  renderBooks(query);
});

// =================================
// Load Awal
// =================================
window.addEventListener("load", () => {
  loadData();
  renderBooks();
});
