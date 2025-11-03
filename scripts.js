// Завдання 1: Робота з об'єктами

let book = {
  title: "Harry Potter and the Sorcerer's Stone",
  author: "J.K. Rowling",
  year: 1997,
  isRead: true,

  // Метод для виведення інформації про книгу
  bookInfo() {
    const info = `Назва: ${this.title}, Автор: ${this.author}, 
    Рік видання: ${this.year}, Прочитана: ${this.isRead ? "Так" : "Ні"}`;
    console.log(info);
    document.getElementById("output").innerText = info;
  }
};

// Виведення початкової інформації
book.bookInfo();

// Зміна значення isRead на протилежне
book.isRead = !book.isRead;

// Виведення оновленої інформації
book.bookInfo();
