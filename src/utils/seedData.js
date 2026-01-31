const User = require("../models/user.model");
const Book = require("../models/book.model");

const seedData = async () => {
  try {
    await User.deleteMany({});
    await Book.deleteMany({});

    await User.insertMany([
      {
        firstName: "Иван",
        lastName: "Иванов",
        username: "ivan_ivanov",
      },
      {
        firstName: "Мария",
        lastName: "Петрова",
        username: "maria_petrova",
      },
      {
        firstName: "Алексей",
        lastName: "Сидоров",
        username: "alexey_sidorov",
      },
      {
        firstName: "Ольга",
        lastName: "Кузнецова",
        username: "olga_kuznetsova",
      },
      {
        firstName: "Дмитрий",
        lastName: "Смирнов",
        username: "dmitry_smirnov",
      },
    ]);

    await Book.insertMany([
      {
        title: "Чистый код",
        author: "Роберт Мартин",
        year: 2008,
      },
      {
        title: "Программист",
        author: "Эндрю Хант",
        year: 1999,
      },
      {
        title: "Паттерны",
        author: "Эрих Гамма",
        year: 1994,
      },
      {
        title: "Рефакторинг",
        author: "Мартин Фаулер",
        year: 1999,
      },
      {
        title: "JavaScript",
        author: "Дуглас Крокфорд",
        year: 2008,
      },
      {
        title: "ВыразительныйJS",
        author: "Марейн Хавербеке",
        year: 2018,
      },
      {
        title: "Node.js",
        author: "Марио Кашиа",
        year: 2020,
      },
      {
        title: "Express.js",
        author: "Азат Мардан",
        year: 2014,
      },
      {
        title: "MongoDB",
        author: "Кристина Чодороу",
        year: 2013,
      },
      {
        title: "REST API",
        author: "Марк Масс",
        year: 2011,
      },
    ]);

  } catch (error) {
    if (error.name === "ValidationError") {
    }
    throw error;
  }
};

module.exports = { seedData };