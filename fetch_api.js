// TODO: Store the API's base URL in a constant
const API_BASE = 'https://matthew-dean-brown.github.io/lifechoices_api/';

// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(API_BASE)
  .then((response) => response.json())
  .then((data) => {
    console.log('All books (.then):', data.books);
  });  

// TODO: Rewrite the same request as an async function using async/await
async function getAllBooks() {
  const response = await fetch(API_BASE);
  const data = await response.json();
  console.log('All books (async/await):', data.books);
}

getAllBooks();

// TODO: Fetch a single book by its id and log its title and year using a template literal
async function getBookById(id) {
  const response = await fetch(API_BASE);
  const data = await response.json();
  
  // Find the book matching the given id (e.g., id 9 is One Hundred Years of Solitude)
  const book = data.books.find((b) => b.id === id);

  if (book) {
    console.log(`The title of the book is ${book.title} and it was published in the year ${book.year}`);
  }
}

getBookById(9);

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
// TODO: Wrap your requests in try...catch and log a friendly error message
async function fetchWithErrorHandling(endpoint) {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Oops! Something went wrong while fetching the data:', error.message);
  }
}

fetchWithErrorHandling('books/999');

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function getAuthorsAndMembers() {
  try {
    // Runs both fetch requests simultaneously
    const [authorsRes, membersRes] = await Promise.all([
      fetch(API_BASE),
      fetch(API_BASE)
    ]);

    const [authorsData, membersData] = await Promise.all([
      authorsRes.json(),
      membersRes.json()
    ]);

    console.log('Authors:', authorsData.authors);
    console.log('Members:', membersData.members);
  } catch (error) {
    console.error('Failed to load authors and members:', error.message);
  }
}

getAuthorsAndMembers();
