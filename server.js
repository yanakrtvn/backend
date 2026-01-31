const app = require("./app");
const connectDatabase = require("./src/config/database");
const { seedData } = require("./src/utils/seedData");
const dotenv = require("dotenv");

dotenv.config();

const PORT = process.env.PORT || 3005;

async function startServer() {
  try {
    console.log("Подключаюсь к MongoDB...");

    await connectDatabase();

    console.log("MongoDB успешно подключена!");

    console.log("Заполняю базу данных начальными данными...");
    try {
      await seedData();
      console.log("База данных успешно заполнена!");
    } catch (seedError) {
      console.warn(
        "Предупреждение: Не удалось заполнить базу данных:",
        seedError.message,
      );
      console.log("Продолжаю с существующими данными...");
    }

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`=================================`);
      console.log(`Сервер запущен по адресу http://127.0.0.1:${PORT}`);
      console.log(`=================================`);
      console.log("\nДоступные эндпоинты:");
      console.log("GET  /                 - Документация API");
      console.log("GET  /health           - Проверка состояния");
      console.log("GET  /api/users        - Получить всех пользователей");
      console.log("GET  /api/users/:id    - Получить пользователя по ID");
      console.log("POST /api/users        - Создать нового пользователя");
      console.log("PUT  /api/users/:id    - Обновить пользователя");
      console.log("DELETE /api/users/:id  - Удалить пользователя");
      console.log("GET  /api/books        - Получить все книги");
      console.log("GET  /api/books/:id    - Получить книгу по ID");
      console.log("POST /api/books        - Создать новую книгу");
      console.log("PUT  /api/books/:id    - Обновить книгу");
      console.log("DELETE /api/books/:id  - Удалить книгу");
      console.log(`\n🌐 Откройте в браузере: http://127.0.0.1:${PORT}`);
    });
  } catch (error) {
    console.error("Не удалось запустить сервер:", error.message);
    console.error("Стек вызовов:", error.stack);
    process.exit(1);
  }
}

startServer();
