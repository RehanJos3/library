function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;

  this.info = function () {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "already read" : "not read yet"}`;
  };
}

const theHobbit = new Book("The Hobbit", "J.R.R. Tolkien", 295, false);
const harryPotter = new Book("Harry Potter","jk Rowling",300,true);
function showBook() {
  document.getElementById("bookInfo").textContent = theHobbit.info();
    document.getElementById("bookInfo").textContent = harryPotter.info();

}
