const BASE_URL = "https://books-api.y55.ir";
const bookList = document.querySelector("#book-list");
async function getBooks() {
    try {
        const response = await fetch(BASE_URL + "/api/books");
        if (!response.ok) {
            console.log(`Error: ${response.status}`);
        }
        const data = await response.json();
        return data.items;
    }
    catch (error) {
        console.log(error);
    }
}
async function renderBooks() {
    try {
        const bookData = await getBooks();
        console.log(bookData);
        console.log(typeof bookData);
        console.log("test");
    }
    catch (error) {
    }
}
const result = await getBooks();
console.log(result);
export {};
