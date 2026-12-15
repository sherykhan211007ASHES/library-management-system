/*
  LIBRARY DESK — DATA STRUCTURES LAB PROJECT
  Core structures implemented manually:
  1. Singly linked list: stores book records and active loans.
  2. Queue (FIFO): stores waiting students for each book.
  3. Stack (LIFO): stores snapshots for the Undo feature.
  Search walks through linked-list nodes; sorting swaps node data.
*/

const STORAGE_KEY = "libraryDeskDataStructures_v1";

// ---------- QUEUE: first in, first out ----------
class QueueNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Queue {
  constructor() {
    this.front = null;
    this.rear = null;
    this.size = 0;
  }

  enqueue(value) {
    const node = new QueueNode(value);
    if (this.rear) this.rear.next = node;
    else this.front = node;
    this.rear = node;
    this.size++;
  }

  dequeue() {
    if (!this.front) return null;
    const removed = this.front;
    this.front = this.front.next;
    this.size--;
    if (!this.front) this.rear = null;
    return removed.value;
  }

  peek() {
    return this.front ? this.front.value : null;
  }

  toArray() {
    const values = [];
    let current = this.front;
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    return values;
  }
}

// ---------- LINKED LIST: book catalog ----------
class BookNode {
  constructor(book) {
    this.data = {
      id: book.id,
      title: book.title,
      author: book.author,
      quantity: Number(book.quantity) || 0
    };
    this.waitingQueue = new Queue();
    (book.waiting || []).forEach((request) => this.waitingQueue.enqueue(request));
    this.next = null;
  }
}

class BookLinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  append(book) {
    const node = new BookNode(book);
    if (!this.head) {
      this.head = node;
    } else {
      let current = this.head;
      while (current.next) current = current.next;
      current.next = node;
    }
    this.size++;
    return node;
  }

  findById(id) {
    let current = this.head;
    while (current) {
      if (current.data.id.toLowerCase() === String(id).trim().toLowerCase()) return current;
      current = current.next;
    }
    return null;
  }

  // Linear search: inspect each node until there are no more nodes.
  search(query) {
    const term = String(query).trim().toLowerCase();
    const matches = [];
    let current = this.head;
    while (current) {
      const book = current.data;
      if (
        book.id.toLowerCase().includes(term) ||
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term)
      ) matches.push(current);
      current = current.next;
    }
    return matches;
  }

  remove(id) {
    let current = this.head;
    let previous = null;
    while (current) {
      if (current.data.id.toLowerCase() === String(id).trim().toLowerCase()) {
        if (previous) previous.next = current.next;
        else this.head = current.next;
        this.size--;
        return current;
      }
      previous = current;
      current = current.next;
    }
    return null;
  }

  // Bubble sort over linked-list nodes (swap their data, not the node links).
  sortBy(field) {
    if (!this.head || !this.head.next) return;
    let swapped;
    do {
      swapped = false;
      let current = this.head;
      while (current.next) {
        let comparison;
        if (field === "id") {
          comparison = current.data.id.localeCompare(current.next.data.id, undefined, { numeric: true, sensitivity: "base" });
        } else {
          comparison = current.data.title.localeCompare(current.next.data.title, undefined, { sensitivity: "base" });
        }
        if (comparison > 0) {
          const temporary = current.data;
          current.data = current.next.data;
          current.next.data = temporary;
          const temporaryQueue = current.waitingQueue;
          current.waitingQueue = current.next.waitingQueue;
          current.next.waitingQueue = temporaryQueue;
          swapped = true;
        }
        current = current.next;
      }
    } while (swapped);
  }

  toArray() {
    const books = [];
    let current = this.head;
    while (current) {
      books.push({ ...current.data, waiting: current.waitingQueue.toArray() });
      current = current.next;
    }
    return books;
  }
}

// ---------- LINKED LIST: active loans ----------
class LoanNode {
  constructor(loan) {
    this.data = { ...loan };
    this.next = null;
  }
}

class LoanLinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  append(loan) {
    const node = new LoanNode(loan);
    if (!this.head) this.head = node;
    else {
      let current = this.head;
      while (current.next) current = current.next;
      current.next = node;
    }
    this.size++;
  }

  findById(id) {
    let current = this.head;
    while (current) {
      if (String(current.data.id) === String(id)) return current.data;
      current = current.next;
    }
    return null;
  }

  removeById(id) {
    let current = this.head;
    let previous = null;
    while (current) {
      if (String(current.data.id) === String(id)) {
        if (previous) previous.next = current.next;
        else this.head = current.next;
        this.size--;
        return current.data;
      }
      previous = current;
      current = current.next;
    }
    return null;
  }

  toArray() {
    const loans = [];
    let current = this.head;
    while (current) {
      loans.push({ ...current.data });
      current = current.next;
    }
    return loans;
  }
}

// ---------- STACK: most recent action is on top ----------
class StackNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class ActionStack {
  constructor() {
    this.top = null;
    this.size = 0;
  }

  push(value) {
    const node = new StackNode(value);
    node.next = this.top;
    this.top = node;
    this.size++;
  }

  pop() {
    if (!this.top) return null;
    const value = this.top.value;
    this.top = this.top.next;
    this.size--;
    return value;
  }

  toArray() {
    const values = [];
    let current = this.top;
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    return values;
  }

  load(values) {
    this.top = null;
    this.size = 0;
    // Array is top-first; push in reverse to reconstruct the same stack.
    for (let i = values.length - 1; i >= 0; i--) this.push(values[i]);
  }
}

// ---------- APPLICATION STATE ----------
let books = new BookLinkedList();
let loans = new LoanLinkedList();
let undoStack = new ActionStack();
let nextLoanId = 1;
let nextRequestId = 1;
let toastTimer = null;
let sortField = "id";

const $ = (id) => document.getElementById(id);

function createLoan(book, student) {
  loans.append({
    id: nextLoanId++,
    bookId: book.data.id,
    bookTitle: book.data.title,
    student,
    issuedAt: new Date().toISOString()
  });
}

function getSnapshot() {
  return {
    books: books.toArray(),
    loans: loans.toArray(),
    nextLoanId,
    nextRequestId,
    sortField
  };
}

function restoreSnapshot(snapshot) {
  books = new BookLinkedList();
  loans = new LoanLinkedList();
  (snapshot.books || []).forEach((book) => books.append(book));
  (snapshot.loans || []).forEach((loan) => loans.append(loan));
  nextLoanId = snapshot.nextLoanId || 1;
  nextRequestId = snapshot.nextRequestId || 1;
  sortField = snapshot.sortField || "id";
  if ($("sortSelect")) $("sortSelect").value = sortField;
}

function saveToBrowser() {
  const payload = {
    state: getSnapshot(),
    undoHistory: undoStack.toArray()
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    showToast("The browser could not save data. Storage may be full or disabled.", true);
  }
}

function recordAction(label) {
  undoStack.push({ label, snapshot: getSnapshot() });
}

function loadFromBrowser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const payload = JSON.parse(saved);
      restoreSnapshot(payload.state || {});
      undoStack.load(Array.isArray(payload.undoHistory) ? payload.undoHistory : []);
      return;
    }
  } catch (error) {
    console.warn("Saved library data could not be read. Starting with demo records.", error);
  }

  // Starter records make the project easier to demonstrate in a lab presentation.
  [
    { id: "BK-101", title: "Data Structures in C++", author: "Seymour Lipschutz", quantity: 3 },
    { id: "BK-102", title: "The Alchemist", author: "Paulo Coelho", quantity: 2 },
    { id: "BK-103", title: "Clean Code", author: "Robert C. Martin", quantity: 1 },
    { id: "BK-104", title: "Introduction to Algorithms", author: "Thomas H. Cormen", quantity: 0 }
  ].forEach((book) => books.append(book));
  saveToBrowser();
}

function showToast(message, isError = false) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

function renderStats() {
  const bookRecords = books.toArray();
  $("statTitles").textContent = books.size;
  $("statAvailable").textContent = bookRecords.reduce((total, book) => total + book.quantity, 0);
  $("statLoans").textContent = loans.size;
  $("statWaiting").textContent = bookRecords.reduce((total, book) => total + book.waiting.length, 0);
  $("loanCountPill").textContent = `${loans.size} active`;
}

function renderBooks() {
  const query = $("searchInput").value.trim();
  const matches = query ? books.search(query) : getBookNodes();
  const tbody = $("bookTableBody");

  if (!matches.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">${query ? "No books match your search." : "Your book catalog is empty. Add your first book using the form."}</td></tr>`;
  } else {
    tbody.innerHTML = matches.map((node, index) => {
      const book = node.data;
      const waitingCount = node.waitingQueue.size;
      return `<tr>
        <td><div class="book-title-cell">
          <span class="book-cover cover-${index % 4}">${escapeHtml(book.title.trim().charAt(0).toUpperCase() || "B")}</span>
          <span class="book-title-text"><strong title="${escapeHtml(book.title)}">${escapeHtml(book.title)}</strong><small>${escapeHtml(book.author)}</small></span>
        </div></td>
        <td><span class="id-text">${escapeHtml(book.id)}</span></td>
        <td><span class="stock-number ${book.quantity === 0 ? "stock-zero" : ""}">${book.quantity}</span></td>
        <td><span class="wait-badge">${waitingCount}</span></td>
        <td><div class="row-actions"><button class="icon-btn" type="button" data-delete-book="${escapeHtml(book.id)}" aria-label="Delete ${escapeHtml(book.title)}" title="Delete book">×</button></div></td>
      </tr>`;
    }).join("");
  }
  $("catalogCount").textContent = `Showing ${matches.length} of ${books.size} books`;
}

function getBookNodes() {
  const nodes = [];
  let current = books.head;
  while (current) {
    nodes.push(current);
    current = current.next;
  }
  return nodes;
}

function renderBookOptions() {
  const records = books.toArray();
  const issueSelect = $("issueBookSelect");
  const waitSelect = $("waitlistBookSelect");
  const selectedIssue = issueSelect.value;
  const selectedWait = waitSelect.value;

  issueSelect.innerHTML = records.length
    ? `<option value="">Choose a book...</option>` + records.map((book) => `<option value="${escapeHtml(book.id)}">${escapeHtml(book.title)} — ${book.quantity} available</option>`).join("")
    : `<option value="">Add a book first</option>`;
  waitSelect.innerHTML = records.length
    ? `<option value="">Select a book...</option>` + records.map((book) => `<option value="${escapeHtml(book.id)}">${escapeHtml(book.title)}</option>`).join("")
    : `<option value="">No books available</option>`;

  if (records.some((book) => book.id === selectedIssue)) issueSelect.value = selectedIssue;
  if (records.some((book) => book.id === selectedWait)) waitSelect.value = selectedWait;
  $("issueButton").disabled = records.length === 0;
  renderWaitlist();
}

function renderLoans() {
  const list = $("loansList");
  const records = loans.toArray();
  if (!records.length) {
    list.innerHTML = `<div class="empty-state"><span class="empty-illustration">↗</span><strong>No active loans</strong><span>Issued books will appear here.</span></div>`;
    return;
  }
  list.innerHTML = records.map((loan) => {
    const initials = loan.student.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("");
    return `<div class="loan-row">
      <div class="loan-info">
        <span class="student-avatar">${escapeHtml(initials || "S")}</span>
        <span class="loan-copy"><strong>${escapeHtml(loan.student)} <span style="color:#a0a4b3;font-weight:400">· ${escapeHtml(loan.bookTitle)}</span></strong><small>${escapeHtml(loan.bookId)} &nbsp; / &nbsp; Issued ${formatDate(loan.issuedAt)}</small></span>
      </div>
      <button class="return-btn" type="button" data-return-loan="${loan.id}">Return</button>
    </div>`;
  }).join("");
}

function renderWaitlist() {
  const selectedId = $("waitlistBookSelect").value;
  const view = $("waitlistView");
  if (!selectedId) {
    view.innerHTML = `<span class="queue-empty">Select a book to view its waiting students.</span>`;
    return;
  }
  const book = books.findById(selectedId);
  if (!book || book.waitingQueue.size === 0) {
    view.innerHTML = `<span class="queue-empty">No students are waiting for this book.</span>`;
    return;
  }
  view.innerHTML = `<div class="queue-list">${book.waitingQueue.toArray().map((request, index) => `
    <div class="queue-item"><span class="queue-position">${index + 1}</span><span class="queue-person"><strong>${escapeHtml(request.student)}</strong><small>Joined ${formatDate(request.requestedAt)}</small></span></div>
  `).join("")}</div>`;
}

function renderHistory() {
  const actions = undoStack.toArray();
  const history = $("historyList");
  history.innerHTML = actions.length
    ? actions.slice(0, 5).map((action, index) => `<div class="history-item"><span class="history-number">${index + 1}</span><span>${escapeHtml(action.label)}</span></div>`).join("")
    : `<span class="history-empty">No changes yet.</span>`;
  $("undoButton").disabled = actions.length === 0;
}

function renderAll() {
  renderStats();
  renderBooks();
  renderBookOptions();
  renderLoans();
  renderHistory();
}

// ---------- FORM ACTIONS ----------
$("addBookForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const id = $("bookId").value.trim();
  const title = $("bookTitle").value.trim();
  const author = $("bookAuthor").value.trim();
  const quantity = Number($("bookQuantity").value);

  if (!id || !title || !author || !Number.isInteger(quantity) || quantity < 0 || quantity > 999) {
    showToast("Enter valid book details and a whole-number quantity (0–999).", true);
    return;
  }
  if (books.findById(id)) {
    showToast("A book with this ID already exists. Use a unique ID.", true);
    return;
  }

  recordAction(`Added book ${id}`);
  books.append({ id, title, author, quantity });
  books.sortBy(sortField);
  $("addBookForm").reset();
  $("bookQuantity").value = "1";
  saveToBrowser();
  renderAll();
  showToast(`“${title}” was added to the catalog.`);
});

$("issueBookForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const student = $("studentName").value.trim();
  const bookId = $("issueBookSelect").value;
  const book = books.findById(bookId);
  if (!student || !book) {
    showToast("Enter a student name and choose a book.", true);
    return;
  }

  if (book.data.quantity > 0) {
    recordAction(`Issued ${book.data.id} to ${student}`);
    book.data.quantity--;
    createLoan(book, student);
    showToast(`${book.data.title} was issued to ${student}.`);
  } else {
    recordAction(`Queued ${student} for ${book.data.id}`);
    book.waitingQueue.enqueue({ id: nextRequestId++, student, requestedAt: new Date().toISOString() });
    showToast(`No copy is available. ${student} joined the waiting queue.`);
  }

  $("studentName").value = "";
  saveToBrowser();
  renderAll();
});

// ---------- CATALOG ACTIONS ----------
$("bookTableBody").addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-book]");
  if (!button) return;
  const id = button.dataset.deleteBook;
  const book = books.findById(id);
  if (!book) return;

  const hasLoan = loans.toArray().some((loan) => loan.bookId.toLowerCase() === id.toLowerCase());
  if (hasLoan || book.waitingQueue.size > 0) {
    showToast("This book has active loans or waiting students. Clear them before deleting it.", true);
    return;
  }
  if (!window.confirm(`Delete “${book.data.title}” (${book.data.id}) from the catalog?`)) return;

  recordAction(`Deleted book ${id}`);
  books.remove(id);
  saveToBrowser();
  renderAll();
  showToast(`Book ${id} was deleted.`);
});

$("searchInput").addEventListener("input", renderBooks);

$("sortSelect").addEventListener("change", (event) => {
  const selected = event.target.value;
  if (selected === sortField) return;
  if (books.size > 1) {
    recordAction(`Sorted books by ${selected === "id" ? "ID" : "title"}`);
    books.sortBy(selected);
  }
  sortField = selected;
  saveToBrowser();
  renderAll();
  showToast(`Books sorted by ${selected === "id" ? "ID" : "title"}.`);
});

// ---------- RETURN AND QUEUE PROCESSING ----------
$("loansList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-return-loan]");
  if (!button) return;
  const loanId = button.dataset.returnLoan;
  const loan = loans.findById(loanId);
  if (!loan) return;
  const book = books.findById(loan.bookId);
  if (!book) {
    showToast("The catalog record for this loan could not be found.", true);
    return;
  }

  recordAction(`Returned ${loan.bookId} from ${loan.student}`);
  loans.removeById(loanId);
  const nextStudent = book.waitingQueue.dequeue();
  if (nextStudent) {
    // The returned physical copy is immediately allocated to the next FIFO request.
    createLoan(book, nextStudent.student);
    showToast(`${loan.student} returned the book. It was issued to waiting student ${nextStudent.student}.`);
  } else {
    book.data.quantity++;
    showToast(`${loan.student} returned ${book.data.title}. One copy is now available.`);
  }
  saveToBrowser();
  renderAll();
});

$("waitlistBookSelect").addEventListener("change", renderWaitlist);

$("undoButton").addEventListener("click", () => {
  const action = undoStack.pop();
  if (!action) return;
  restoreSnapshot(action.snapshot);
  saveToBrowser();
  renderAll();
  showToast(`Undid: ${action.label}.`);
});

// ---------- STARTUP ----------
const now = new Date();
$("todayLabel").textContent = now.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
loadFromBrowser();
renderAll();
