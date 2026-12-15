import express from "express";
import path from "path";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import fileUpload from "express-fileupload";
import { fileURLToPath } from "url";

import authRoutes from "./src/routes/authRoutes.js";
import bookRoutes from "./src/routes/bookRoutes.js";
import connectDB from "./src/config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 5000;

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());
app.use(fileUpload({}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));
app.use(express.static(path.join(__dirname, "public")));

io.on("connect", (socket) => {
    console.log("Клиент подключился", socket.id);

    socket.on("Чат", (msg) => {
        console.log("Сообщение: ", msg);
        io.emit("Чат", msg);
    });
    
    socket.on("disconnect", () => {
        console.log("Клиент отключился", socket.id);
    });
});

connectDB();

app.use("/api", authRoutes);
app.use("/api", bookRoutes);

server.listen(PORT, () => {
    console.log("Сервер успешно запущен на порту: " + PORT);
});
