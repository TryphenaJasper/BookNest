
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
    }
];

const bookList = document.getElementById("bookList");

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
