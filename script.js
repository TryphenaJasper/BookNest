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
    if (bookList === null) {
        return;
    }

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

if (bookList !== null) {
    displayBooks(books);
}

//SEARCH BOOKS

const searchInput = document.getElementById("searchInput");

if (searchInput !== null) {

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

}
function normalizeText(text) {
    return text.toLowerCase().replace(/[ .]/g, "");
}


// Load previously saved book availability
const savedAvailability = JSON.parse(
    localStorage.getItem("bookAvailability")
);

// Restore availability when the website opens
if (savedAvailability !== null) {

    books.forEach(function(book) {

        if (savedAvailability[book.id] !== undefined) {
            book.available = savedAvailability[book.id];
        }

    });

}

// Load previously saved reservations
let reservations = JSON.parse(
    localStorage.getItem("reservations")
) || [];

function saveBookAvailability() {

    const availabilityData = {};

    books.forEach(function(book) {
        availabilityData[book.id] = book.available;
    });

    localStorage.setItem(
        "bookAvailability",
        JSON.stringify(availabilityData)
    );
}


function saveReservations() {

    localStorage.setItem(
        "reservations",
        JSON.stringify(reservations)
    );

}

function reserveBook(bookId) {

    // Find the requested book
    const book = books.find(function(book) {
        return book.id === bookId;
    });

    // Check whether the book exists
    if (book === undefined) {
        alert("Book not found!");
        return;
    }

    // Check whether the book is available
    if (!checkAvailability(bookId)) {
        alert("Sorry! This book is unavailable.");
        return;
    }

    // Create a reservation record
    const reservation = {
        reservationId: Date.now(),
        bookId: book.id,
        reservationDate: new Date().toLocaleDateString(),
        status: "Active"
    };

    // Add reservation to the array
    reservations.push(reservation);

    // Update book availability
    book.available = false;

    // Save both changes
    saveBookAvailability();
    saveReservations();

    // Refresh the displayed books
    displayBooks(books);

    alert("Book reserved successfully!");
}

function getReservations() {

    return reservations;

}

function getReservationById(reservationId) {

    const reservation = reservations.find(function(reservation) {
        return reservation.reservationId === reservationId;
    });

    if (reservation === undefined) {
        return null;
    }

    return reservation;
}


function cancelReservation(reservationId) {

    // Find the reservation
    const reservation = getReservationById(reservationId);

    if (reservation === null) {
        alert("Reservation not found!");
        return;
    }

    // Find the corresponding book
    const book = books.find(function(book) {
        return book.id === reservation.bookId;
    });

    if (book === undefined) {
        alert("Book not found!");
        return;
    }

    // Remove the reservation from the array
    reservations = reservations.filter(function(reservation) {
        return reservation.reservationId !== reservationId;
    });

    // Make the book available again
    book.available = true;

    // Save updated data
    saveReservations();
    saveBookAvailability();

    // Refresh the displayed books
    displayBooks(books);
    displayReservations();

    alert("Reservation cancelled successfully!");
}


console.log("All reservations:", getReservations());

console.log(
    "First reservation:",
    getReservationById(reservations[0].reservationId)
);

function getReservationStatus(bookId) {

    const reservation = reservations.find(function(reservation) {
        return reservation.bookId === bookId;
    });

    if (reservation === undefined) {
        return "Not Reserved";
    }

    return "Reserved";
}

function displayReservations() {

    const reservationList = document.getElementById("reservationList");

    if (reservationList === null) {
        return;
    }

    reservationList.innerHTML = "";

    if (reservations.length === 0) {
        reservationList.innerHTML = "<p>You haven't reserved any books yet.</p>";
        return;
    }

    reservations.forEach(function(reservation) {

        const book = books.find(function(book) {
            return book.id === reservation.bookId;
        });

        if (book === undefined) {
            return;
        }

        const card = document.createElement("article");

        card.className = "book-card";

        card.innerHTML = `
            <div class="book-cover ${book.coverClass}">
                <span>${book.title}</span>
            </div>

            <div class="book-details">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <p>Reserved on: ${reservation.reservationDate}</p>

                <button onclick="cancelReservation(${reservation.reservationId})">
                    Cancel Reservation
                </button>
            </div>
        `;

        reservationList.appendChild(card);

    });
}
if (document.getElementById("reservationList") !== null) {
    displayReservations();
}
