const Library = [];

function Book(title, author, pages, read, comments = '') {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.comments = comments;
}

function addBookToLibrary(book) {
    Library.push(book);
}

function displayLibrary() {

    const libraryContainer = document.querySelector('#library-container');
    libraryContainer.innerHTML = '';

    Library.forEach((book, index) => {
        const bookDiv = document.createElement('div');       
        const titleEl = document.createElement('strong');
        titleEl.textContent = book.title;
        const authorEl = document.createElement('div');
        authorEl.textContent = book.author;
        const pagesEl = document.createElement('div');
        pagesEl.textContent = `${book.pages} pages`;
        const readEl = document.createElement('div');
        readEl.textContent = book.read ? 'Read' : 'Not read';
        bookDiv.append(titleEl, authorEl, pagesEl, readEl);

        if (book.read && book.comments) {
            const commentEl = document.createElement('div');
            commentEl.textContent = book.comments;
            bookDiv.appendChild(commentEl);
        }

        if (!book.read) {
            const markReadBtn = document.createElement('button');
            markReadBtn.textContent = 'Mark as Read';
            markReadBtn.type = 'button';
            markReadBtn.addEventListener('click', () => {
                book.read = true;
                displayLibrary();
            });
            bookDiv.appendChild(markReadBtn);
        }

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.type = 'button';
        deleteBtn.addEventListener('click', () => {
            Library.splice(index, 1);
            displayLibrary();
        });
        bookDiv.appendChild(deleteBtn);

        libraryContainer.appendChild(bookDiv);
    });
}

const addBookBtn = document.querySelector('#addBookBtn');
const bookForm = document.querySelector('#bookForm');

addBookBtn.addEventListener('click', () => {
    bookForm.classList.toggle('hidden');
});

bookForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    const title = bookForm.title.value;
    const author = bookForm.author.value;
    const pages = bookForm.pages.value.trim() || 'unknown number of ';
    const read = bookForm.read.checked;
    const comments = read ? bookForm.comments.value.trim() : '';

    const newBook = new Book(title, author, pages, read, comments);
    addBookToLibrary(newBook);
    displayLibrary();
    bookForm.reset();
    bookForm.comments.classList.add('hidden');
    bookForm.classList.toggle('hidden');
});

const readCheckbox = bookForm.read;
const commentsField = bookForm.comments;
const commentsLabel = bookForm.querySelector('label[for="comments"]');

readCheckbox.addEventListener('change', () => {
    commentsField.classList.toggle('hidden', !readCheckbox.checked);
    commentsLabel.classList.toggle('hidden', !readCheckbox.checked);
});



