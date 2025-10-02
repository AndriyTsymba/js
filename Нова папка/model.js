class BookModel {
  constructor() {
    this.books = [];
  }

  addBook(title, author) {
    const duplicate = this.books.some(book =>
      book.title.toLowerCase() === title.toLowerCase().trim() &&
      book.author.toLowerCase() === author.toLowerCase().trim()
    );

    if (duplicate) {
      throw new Error("Книга з таким ім'ям і автором вже існує.");
    }

    const book = {
      id: Date.now(),
      title,
      author
    };

    this.books.push(book);
    this.sortBooks(); // сортуємо після додавання
  }

  deleteBook(id) {
    this.books = this.books.filter(book => book.id !== id);
  }

  getBooks() {
    return this.books;
  }

  sortBooks() {
    this.books.sort((a, b) => a.title.localeCompare(b.title));
  }
}


