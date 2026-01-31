const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");

class UserController {
  async getAllUsers(req, res, next) {
    try {
      const users = await User.find().sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        count: users.length,
        data: users,
      });
    } catch (error) {
      next(new ApiError(500, "Ошибка сервера при получении пользователей"));
    }
  }

  async getUserById(req, res, next) {
    try {
      const user = await User.findById(req.params.id);

      if (!user) {
        return next(new ApiError(404, `Пользователь с ID ${req.params.id} не найден`));
      }

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      if (error.name === "CastError") {
        return next(new ApiError(400, "Неверный формат ID пользователя"));
      }
      next(new ApiError(500, "Ошибка сервера при получении пользователя"));
    }
  }

  async createUser(req, res, next) {
    try {
      const { firstName, lastName, username } = req.body;

      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return next(new ApiError(400, "Имя пользователя уже существует"));
      }

      const user = await User.create({
        firstName,
        lastName,
        username,
      });

      res.status(201).json({
        success: true,
        message: "Пользователь успешно создан",
        data: user,
      });
    } catch (error) {
      if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map((err) => err.message);
        return next(new ApiError(400, messages.join(", ")));
      }
      next(new ApiError(500, "Ошибка сервера при создании пользователя"));
    }
  }

  async updateUser(req, res, next) {
    try {
      const { firstName, lastName, username } = req.body;

      let user = await User.findById(req.params.id);

      if (!user) {
        return next(new ApiError(404, `Пользователь с ID ${req.params.id} не найден`));
      }

      if (username && username !== user.username) {
        const existingUser = await User.findOne({ username });
        if (existingUser) {
          return next(new ApiError(400, "Имя пользователя уже существует"));
        }
      }

      user = await User.findByIdAndUpdate(
        req.params.id,
        { firstName, lastName, username },
        {
          new: true,
          runValidators: true,
        }
      );

      res.status(200).json({
        success: true,
        message: "Пользователь успешно обновлен",
        data: user,
      });
    } catch (error) {
      if (error.name === "CastError") {
        return next(new ApiError(400, "Неверный формат ID пользователя"));
      }
      if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map((err) => err.message);
        return next(new ApiError(400, messages.join(", ")));
      }
      next(new ApiError(500, "Ошибка сервера при обновлении пользователя"));
    }
  }

  async deleteUser(req, res, next) {
    try {
      const user = await User.findById(req.params.id);

      if (!user) {
        return next(new ApiError(404, `Пользователь с ID ${req.params.id} не найден`));
      }

      await user.deleteOne();

      res.status(200).json({
        success: true,
        message: "Пользователь успешно удален",
        data: {},
      });
    } catch (error) {
      if (error.name === "CastError") {
        return next(new ApiError(400, "Неверный формат ID пользователя"));
      }
      next(new ApiError(500, "Ошибка сервера при удалении пользователя"));
    }
  }
}

module.exports = new UserController();