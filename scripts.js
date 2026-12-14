const Library = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(book) {
    Library.push(book);
}

function displayLibrary() {
    Library.forEach(book =>{
        return `${book.title} by ${book.author}, ${book.pages} pages, ${book.read ? 'read' : 'not read'}`;
    })
}

const addBookBtn = document.querySelector('#addBookBtn');
const bookForm = document.querySelector('#bookForm');

addBookBtn.addEventListener('click', () => {
    bookForm.classList.toggle('hidden');
});

