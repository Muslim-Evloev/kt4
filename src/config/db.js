import mongoose from "mongoose";

export default async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/kt4");
    console.log("MongoDB успешно подключен");
  } catch (err) {
    console.log("Ошибка при подключении к MongoDB", err.message);
    process.exit(1);
  }
};