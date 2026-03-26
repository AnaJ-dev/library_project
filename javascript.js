//stores all books

let myLibrary = [];




//generate a book
function Book(title, author, pages, haveRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.haveRead = haveRead;
    this.id = crypto.randomUUID()
}
//proto info not!! stored inside each book object - this info only separately in proto only.
Book.prototype.info = function () {
    return `${this.title} by ${this.author}, ${this.pages}, ${this.haveRead}`;

};
Book.prototype.toggleRead = function () {
    if (this.haveRead === 'Read') {
        this.haveRead = 'Not read';
    } else if (this.haveRead === 'Not read') {
        this.haveRead = 'Read';
    }
};



const book1 = new Book("The Hobbit", "J.R.R. Tolkien", 300, "Not read");
const book2 = new Book("Some other book", "R.R", 245, "Read");






function addBookToLibrary(book) {
    myLibrary.push(book)

}
addBookToLibrary(book1)
addBookToLibrary(book2)



const booksDisplay = document.querySelector('.tbody')


function buildTable() {
    booksDisplay.innerHTML = ''

    for (const el of myLibrary) {
        let createRows = booksDisplay.insertRow() //tr
        console.log(createRows)

        let addTitle = createRows.insertCell() //td
        let bTitle = addTitle.innerText = el.title


        let addAuthor = createRows.insertCell() //td
        let bAuth = addAuthor.innerText = el.author


        let addPages = createRows.insertCell() //td
        let bPages = addPages.innerText = el.pages


        let addRead = createRows.insertCell() //td
        let bRead = addRead.innerText = el.haveRead

        //curent element ID
        let bookIdea = el.id


        let addRemoveRow = createRows.insertCell() //td
        let RemoveBtn = document.createElement("button");
        RemoveBtn.textContent = "Remove";
        addRemoveRow.append(RemoveBtn)

        RemoveBtn.addEventListener('click', () => {

            bookIdea

            for (let i = 0; i < myLibrary.length; i++) {
                if (bookIdea === myLibrary[i].id) {
                    myLibrary.splice(i, 1)
                    console.log(myLibrary)
                    buildTable()
                    break
                }


            }




        })

        let addToggleBtn = createRows.insertCell() //td
        let ToggleBtn = document.createElement('button')
        ToggleBtn.textContent = 'Change Status'
        addToggleBtn.append(ToggleBtn)

        ToggleBtn.addEventListener('click', () => {
            for (let i = 0; i < myLibrary.length; i++) {
                if (bookIdea === myLibrary[i].id) {
                    myLibrary[i].toggleRead();
                    buildTable();
                    break;
                }
            }
        });


    }


}


buildTable()

let bookForm = document.querySelector('.bookForm')
let btnClick = document.querySelector('.btn')

bookForm.addEventListener('submit', (e) => {
    e.preventDefault()



    let titleVal = title_input.value

    let authVal = auth_input.value

    let pagesNr = pages_input.value

    let readStatus = read_YN.value





    console.log(titleVal, authVal, pagesNr, readStatus)

    let passValsContructor = new Book(titleVal, authVal, pagesNr, readStatus)
    addBookToLibrary(passValsContructor)
    buildTable()
    bookForm.reset()
})

console.log(myLibrary)
