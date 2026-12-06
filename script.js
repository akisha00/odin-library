const myLibrary = []
const grid = document.querySelector(".grid")
const addButton = document.getElementById("add-button")

function Book(name,author,description,pages){
    this.name = name
    this.author = author
    this.description = description
    this.pages = pages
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


function renderBooks(){
    
    grid.replaceChildren()
    let i = 0
    myLibrary.forEach(book => {

        const bookDiv = document.createElement("div")
        bookDiv.id = i
        const bookName = document.createElement("div")
        const bookAuthor = document.createElement("div")
        const bookPages = document.createElement("div")

        const readButton = document.createElement("button")
        const removeButton = document.createElement("button")


        readButton.addEventListener("click", (event) => {
            readBook(book, bookDiv.id)
            renderBooks()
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