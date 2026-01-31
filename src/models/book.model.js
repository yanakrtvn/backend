const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Название обязательно"],
      minlength: [2, "Название должно содержать минимум 2 символа"],
      maxlength: [20, "Название не может превышать 20 символов"],
      trim: true,
    },
    author: {
      type: String,
      required: [true, "Автор обязателен"],
      minlength: [2, "Автор должен содержать минимум 2 символа"],
      maxlength: [20, "Автор не может превышать 20 символов"],
      trim: true,
    },
    year: {
      type: Number,
      required: [true, "Год обязателен"],
      min: [1000, "Год должен быть не менее 1000"],
      max: [new Date().getFullYear(), `Год не может быть в будущем`],
      validate: {
        validator: Number.isInteger,
        message: "Год должен быть целым числом",
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: function (doc, ret) {
        delete ret.__v;
        delete ret.createdAt;
        delete ret.updatedAt;
        return ret;
      },
    },
    toObject: {
      virtuals: true,
    },
  },
);

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;