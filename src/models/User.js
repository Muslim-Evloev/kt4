import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Имя пользователя не может быть пустым"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email не может быть пустым"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Пароль не может быть пустым"],
      select: false, 
    },
    avatar: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);
