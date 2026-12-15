import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Название книги не может быть пустым"],
      trim: true,
    },
    author: {
      type: String,
      required: [true, "Автор книги не может быть пустым"],
      trim: true,
    },
    genre: {
      type: String,
      required: [true, "Жанр книги не может быть пустым"],
      trim: true,
     
    },
    year: {
      type: Number,
      required: [true, "Год издания не может быть пустым"],
      min: [1000, "Некорректный год издания"],
      max: [new Date().getFullYear(), "Год издания не может быть больше текущего"],
    },
    images: [
      {
        type: String,
      },
    ],
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Book", bookSchema);
