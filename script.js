const myLibrary = []
const grid = document.querySelector(".grid")
const addButton = document.getElementById("add-button")

function Book(name,author,description,pages){
    this.name = name
    this.author = author
    this.description = description
    this.pages = pages
    this.read = false
}

function addBookToLibrary(){
    const name = document.querySelector("#name").value
    const author = document.querySelector("#author").value
    const description = document.querySelector("#description").value
    const pages = document.querySelector("#pages").value

    myLibrary.push(new Book(name,author,description,pages))
}

function removeBook(book,i)
{
    const index = myLibrary.indexOf(book)
    myLibrary.splice(i,1)
    document.getElementById(i)?.remove
}

function readBook(book, i){
    book.read = !book.read
    const bookDiv = document.getElementById(i)
    if (book.read) {
            bookDiv.classList.add("read")
    }else{
        bookDiv.classList.remove("read")
    }  

}


function renderBooks(){
    
    grid.replaceChildren()
    let i = 0
    myLibrary.forEach(book => {

        const bookDiv = document.createElement("div")
        bookDiv.id = i
        bookDiv.classList.add("book")
        const bookName = document.createElement("div")
        const bookAuthor = document.createElement("div")
        const bookPages = document.createElement("div")

        const readButton = document.createElement("button")
        readButton.id = "read-button"
        readButton.textContent = "Read"

        const removeButton = document.createElement("button")

        removeButton.id = "remove-button"
        removeButton.textContent = "Remove"

        if (book.read) {
            bookDiv.classList.add("read")
        }
        else{
            bookDiv.classList.remove("read")
        }  

        readButton.addEventListener("click", (event) => {
            readBook(book, bookDiv.id)
        })
        removeButton.addEventListener("click", (event) => {
            removeBook(book, bookDiv.id)
            renderBooks()
        })
        bookName.textContent = book.name
        bookAuthor.textContent = book.author
        bookPages.textContent = "Pages: " + book.pages

        bookDiv.append(bookName,bookAuthor,bookPages,readButton,removeButton)

        i++

        grid.append(bookDiv)

        // const img = document.createElement("img")
        // img.src = "book.gif"
       // bookDiv.append(img)
    });
}


addButton.addEventListener("click", (event) => {
    addBookToLibrary()
    renderBooks()
})