const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "Имя обязательно"],
      minlength: [2, "Имя должно содержать минимум 2 символа"],
      maxlength: [20, "Имя не может превышать 20 символов"],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, "Фамилия обязательна"],
      minlength: [2, "Фамилия должна содержать минимум 2 символа"],
      maxlength: [20, "Фамилия не может превышать 20 символов"],
      trim: true,
    },
    username: {
      type: String,
      required: [true, "Имя пользователя обязательно"],
      minlength: [5, "Имя пользователя должно содержать минимум 5 символов"],
      maxlength: [20, "Имя пользователя не может превышать 20 символов"],
      unique: true,
      trim: true,
      lowercase: true,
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

userSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
});

const User = mongoose.model("User", userSchema);

module.exports = User;