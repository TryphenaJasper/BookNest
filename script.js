const books = [
    {
        id: 1,
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "Fantasy",
        available: true,
        coverClass: "cover-one"
    },
    {
        id: 2,
        title: "The Richest Man in Babylon",
        author: "George S. Clason",
        category: "Finance",
        available: true,
        coverClass: "cover-two"
    },
    {
        id: 3,
        title: "The Shining",
        author: "Stephen King",
        category: "Horror",
        available: false,
        coverClass: "cover-three"
    },
    {
        id: 4,
        title: "1984",
        author: "George Orwell",
        category: "Fiction",
        available: true,
        coverClass: "cover-four"
    },
    {
        id: 5,
        title: "The Psychology of Money",
        author: "Morgan Housel",
        category: "Finance",
        available: true,
        coverClass: "cover-one"
    },
    {
        id: 6,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self-Help",
        available: true,
        coverClass: "cover-two"
    },
    {
        id: 7,
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        available: false,
        coverClass: "cover-three"
    },
    {
        id: 8,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "Romance",
        available: true,
        coverClass: "cover-four"
    },
    {
        id: 9,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        category: "Fantasy",
        available: true,
        coverClass: "cover-one"
    },
    {
        id: 10,
        title: "It Ends with Us",
        author: "Colleen Hoover",
        category: "Romance",
        available: false,
        coverClass: "cover-two"
    },
    {
        id: 11,
        title: "Ikigai",
        author: "Hector Garcia",
        category: "Self-Help",
        available: true,
        coverClass: "cover-three"
    },
    {
        id: 12,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        category: "Thriller",
        available: true,
        coverClass: "cover-four"
    },
    {
        id: 13,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        category: "Finance",
        available: true,
        coverClass: "cover-one"
    },
    {
        id: 14,
        title: "The Fault in Our Stars",
        author: "John Green",
        category: "Romance",
        available: false,
        coverClass: "cover-two"
    },
    {
        id: 15,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Science",
        available: true,
        coverClass: "cover-three"
    },
    {
        id: 16,
        title: "The Hunger Games",
        author: "Suzanne Collins",
        category: "Fantasy",
        available: true,
        coverClass: "cover-four"
    },

    {
        id: 17,
        title: "Dune",
        author: "Frank Herbert",
        category: "Science Fiction",
        available: true,
        coverClass: "cover-one"
    },
    {
        id: 18,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Fiction",
        available: true,
        coverClass: "cover-two"
    },
    {
        id: 19,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "History",
        available: false,
        coverClass: "cover-three"
    },
    {
        id: 20,
        title: "The Book Thief",
        author: "Markus Zusak",
        category: "Historical Fiction",
        available: true,
        coverClass: "cover-four"
    },
    {
        id: 21,
        title: "Deep Work",
        author: "Cal Newport",
        category: "Productivity",
        available: true,
        coverClass: "cover-one"
    },
    {
        id: 22,
        title: "The Da Vinci Code",
        author: "Dan Brown",
        category: "Thriller",
        available: false,
        coverClass: "cover-two"
    },
    {
        id: 23,
        title: "Wings of Fire",
        author: "A.P.J. Abdul Kalam",
        category: "Autobiography",
        available: true,
        coverClass: "cover-three"
    },
    {
        id: 24,
        title: "The Midnight Library",
        author: "Matt Haig",
        category: "Fantasy",
        available: true,
        coverClass: "cover-four"
    }

];
// CHECK BOOK AVAILABILITY
function checkAvailability(bookId) {

    const book = books.find(function(book) {
        return book.id === bookId;
    });

    if (book === undefined) {
        return null;
    }

    return book.available;
}

// AVAILABLE BOOKS

function getAvailableBooks() {

    const availableBooks = books.filter(function(book) {
        return book.available === true;
    });

    return availableBooks;
}

//UNAVAILABLE BOOKS
function getUnavailableBooks() {

    const unavailableBooks = books.filter(function(book) {
        return book.available === false;
    });

    return unavailableBooks;
}

const bookList = document.getElementById("bookList");

//DISPLAY BOOKS

function displayBooks(bookArray) {
    bookList.innerHTML = "";

    bookArray.forEach(function(book) {

        const card = document.createElement("article");
        card.className = "book-card";

        card.innerHTML = `
            <div class="book-cover ${book.coverClass}">
                <span>${book.title}</span>
            </div>

            <div class="book-details">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <button onclick="reserveBook(${book.id})">
                    ${book.available ? "Reserve" : "Unavailable"}
                </button>
            </div>
        `;

        bookList.appendChild(card);
    });
}

displayBooks(books);

//SEARCH BOOKS

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    const searchText = normalizeText(searchInput.value);

    const filteredBooks = books.filter(function(book) {

        const title = normalizeText(book.title);
        const author = normalizeText(book.author);

        return title.includes(searchText) ||
               author.includes(searchText);

    });

    displayBooks(filteredBooks);

});
function normalizeText(text) {
    return text.toLowerCase().replace(/[ .]/g, "");
}
