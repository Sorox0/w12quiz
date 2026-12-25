import { Book, ApiResponse } from "./type.js"

const BASE_URL = "https://books-api.y55.ir"

const bookList = document.querySelector<HTMLDivElement>("#book-list")

async function getBooks(): Promise<Book[] | undefined> {

    try {
        const response = await fetch(BASE_URL + "/api/books")

        if (!response.ok) {
            console.log(`Error: ${response.status}`)
        }

        const data:any = await response.json()

        return data.items

    } catch (error) {
        console.log(error)
    }
}

async function render():Promise<void> {
    bookList?.replaceChildren()

    try {
        const bookData: Book[] | undefined = await getBooks()
        console.log(bookData)
        if(!bookData)return;

        bookData.forEach(item => )
    }
    catch (error) {
        
    }

}

const result = await getBooks()
console.log(result)