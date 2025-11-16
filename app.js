const myLibrary = [
  {
    id: 100,
    title: "The Silent Forest",
    author: "Hannah Green",
    pages: 312,
    readStatus: true,
  },
  {
    id: 101,
    title: "Journey to the North",
    author: "Michael Rivers",
    pages: 421,
    readStatus: false,
  },
  {
    id: 102,
    title: "Coding for Beginners",
    author: "Sarah Johnson",
    pages: 210,
    readStatus: true,
  },
];

const popupCont = document.getElementById("popupContainer");
const openPopupBtn = document.getElementById("addBookBtn");
const closePopupBtn = document.getElementById("closePopupButton");
const form = document.getElementById("popupAddBook");

function Book(id, title, author, pages, readStatus) {
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.readStatus = readStatus;
}

//display functions
function openPopup() {
  popupCont.style.display = "flex";
}

function closePopup() {
  popupCont.style.display = "none";
}

openPopupBtn.addEventListener("click", openPopup);
closePopupBtn.addEventListener("click", closePopup);

//When form is completed
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const tempBook = new Book();
  tempBook.id = crypto.randomUUID();
  tempBook.title = document.getElementById("title").value;
  tempBook.author = document.getElementById("author").value;
  tempBook.pages = document.getElementById("pages").value;
  tempBook.readStatus = false;

  addBooktoLibrary(tempBook);
  displayAllBooks();
  closePopup();
  form.reset();
});

//Creates book object
function addBooktoLibrary(book) {
  myLibrary.push(book);
}

//Displays all books in table
function displayAllBooks() {
  const tableBody = document.querySelector("#bookTable tbody");
  tableBody.innerHTML = "";
  myLibrary.forEach((book) => {
    const row = document.createElement("tr");

    const readButton = `<button class="readStatus ${
      book.readStatus ? "readTrue" : "readFalse"
    }" data-id="${book.id}">${book.readStatus ? "Read" : "Not Read"}</button>`;

    row.innerHTML = `
      <td>${book.id}</td>
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.pages}</td>
      <td>${readButton}</td>
      <td><button class="deleteBtn" data-id="${book.id}">Delete Book</button></td>
    `;
    tableBody.append(row);
  });
}

//Remove book from the table/array
document.querySelector("#bookTable").addEventListener("click", (e) => {
  if (e.target.classList.contains("deleteBtn")) {
    const bookId = e.target.dataset.id;
    console.log(bookId);

    const index = myLibrary.findIndex((x) => x.id == bookId);
    myLibrary.splice(index, 1);
    displayAllBooks();
  }
});

//Toggle read status
document.querySelector("#bookTable").addEventListener("click", (e) => {
  if (e.target.classList.contains("readTrue")) {
    const bookId = e.target.dataset.id;

    const book = myLibrary.find((book) => bookId == book.id);
    book.readStatus = false;
  } else {
    const bookId = e.target.dataset.id;

    const book = myLibrary.find((book) => bookId == book.id);
    book.readStatus = true;
  }

  displayAllBooks();
});

displayAllBooks();
