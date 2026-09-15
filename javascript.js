
//stores all books

let myLibrary = [];



class Book {
    constructor(title, author, pages, haveRead) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.haveRead = haveRead;
        this.id = crypto.randomUUID()

    }

    info() {
        return `${this.title} by ${this.author}, ${this.pages}, ${this.haveRead}`;
    }

    toggleRead() {
        if (this.haveRead === 'Read') {
            this.haveRead = 'Not read';
        } else if (this.haveRead === 'Not read') {
            this.haveRead = 'Read';
        }

    }
}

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

        let addTitle = createRows.insertCell() //td
        addTitle.innerText = el.title


        let addAuthor = createRows.insertCell() //td
        addAuthor.innerText = el.author


        let addPages = createRows.insertCell() //td
        addPages.innerText = el.pages


        let addRead = createRows.insertCell() //td
        addRead.innerText = el.haveRead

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
let title_input = document.querySelector('#title_input')
let auth_input = document.querySelector('#auth_input')
let pages_input = document.querySelector('#pages_input')
let read_YN = document.querySelector('#read_YN')

bookForm.addEventListener('submit', (e) => {
    e.preventDefault()


    let titleVal = title_input.value

    let authVal = auth_input.value

    let pagesNr = pages_input.value

    let readStatus = read_YN.value


    title_input.setCustomValidity('')
    auth_input.setCustomValidity('')
    pages_input.setCustomValidity('')
    read_YN.setCustomValidity('')


    if (title_input.validity.valueMissing) {
        title_input.setCustomValidity('The title must be filled!')
        title_input.reportValidity()
        return
    }

    if (auth_input.validity.valueMissing) {
        auth_input.setCustomValidity('The author name must be filled!')
        auth_input.reportValidity();

        return
    }

    if (pages_input.validity.valueMissing) {
        pages_input.setCustomValidity('The pages field must be filled!')
        pages_input.reportValidity();

        return
    }

    if (read_YN.validity.valueMissing) {
        read_YN.setCustomValidity('The read status must be filled!')
        read_YN.reportValidity();

        return
    }


    let passValsContructor = new Book(titleVal, authVal, pagesNr, readStatus)
    addBookToLibrary(passValsContructor)
    buildTable()
    bookForm.reset()
})

console.log(myLibrary)
