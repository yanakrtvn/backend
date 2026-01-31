const Book = require("../models/book.model");
const ApiError = require("../utils/ApiError");

class BookController {
  async getAllBooks(req, res, next) {
    try {
      const books = await Book.find().sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        count: books.length,
        data: books,
      });
    } catch (error) {
      next(new ApiError(500, "Ошибка сервера при получении книг"));
    }
  }

  async getBookById(req, res, next) {
    try {
      const book = await Book.findById(req.params.id);

      if (!book) {
        return next(
          new ApiError(404, `Книга с ID ${req.params.id} не найдена`),
        );
      }

      res.status(200).json({
        success: true,
        data: book,
      });
    } catch (error) {
      if (error.name === "CastError") {
        return next(new ApiError(400, "Неверный формат ID книги"));
      }
      next(new ApiError(500, "Ошибка сервера при получении книги"));
    }
  }

  async createBook(req, res, next) {
    try {
      const { title, author, year } = req.body;

      const book = await Book.create({
        title,
        author,
        year,
      });

      res.status(201).json({
        success: true,
        message: "Книга успешно создана",
        data: book,
      });
    } catch (error) {
      if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map((err) => err.message);
        return next(new ApiError(400, messages.join(", ")));
      }
      next(new ApiError(500, "Ошибка сервера при создании книги"));
    }
  }

  async updateBook(req, res, next) {
    try {
      const { title, author, year } = req.body;

      let book = await Book.findById(req.params.id);

      if (!book) {
        return next(
          new ApiError(404, `Книга с ID ${req.params.id} не найдена`),
        );
      }

      book = await Book.findByIdAndUpdate(
        req.params.id,
        { title, author, year },
        {
          new: true,
          runValidators: true,
        },
      );

      res.status(200).json({
        success: true,
        message: "Книга успешно обновлена",
        data: book,
      });
    } catch (error) {
      if (error.name === "CastError") {
        return next(new ApiError(400, "Неверный формат ID книги"));
      }
      if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map((err) => err.message);
        return next(new ApiError(400, messages.join(", ")));
      }
      next(new ApiError(500, "Ошибка сервера при обновлении книги"));
    }
  }

  async deleteBook(req, res, next) {
    try {
      const book = await Book.findById(req.params.id);

      if (!book) {
        return next(
          new ApiError(404, `Книга с ID ${req.params.id} не найдена`),
        );
      }

      await book.deleteOne();

      res.status(200).json({
        success: true,
        message: "Книга успешно удалена",
        data: {},
      });
    } catch (error) {
      if (error.name === "CastError") {
        return next(new ApiError(400, "Неверный формат ID книги"));
      }
      next(new ApiError(500, "Ошибка сервера при удалении книги"));
    }
  }
}

module.exports = new BookController();
