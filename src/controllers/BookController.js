import Book from "../models/Book.js";
import fileService from "../services/fileService.js";

class BookController {

    
    async GetAll(req, res) {
        try {
            const { genre, author, year } = req.query;
            const filter = {};

            if (genre) filter.genre = genre;
            
            if (author) filter.author = { $regex: author, $options: "i" };
            if (year) filter.year = Number(year);

            const books = await Book.find(filter);
            res.status(200).json(books);
        } catch (err) {
            res.status(500).json({ message: "Ошибка при получении книг: " + err.message });
        }
    }

    
    async GetOne(req, res) {
        try {
            const { id } = req.params;
            const book = await Book.findById(id);

            if (!book) {
                return res.status(404).json({ message: "Книга не найдена" });
            }

            res.status(200).json(book);
        } catch (err) {
            res.status(400).json({ message: "Ошибка при получении книги: " + err.message });
        }
    }

    
    async Create(req, res) {
        try {
            let filesPath = [];

            if (req.files && req.files.images) {
                const files = Array.isArray(req.files.images)
                    ? req.files.images
                    : [req.files.images];

                for (const file of files) {
                    const checkFile = await fileService.saveFile(file);
                    filesPath.push(checkFile);
                }
            }

            const { title, author, genre, year } = req.body;

            const book = await Book.create({
                title,
                author,
                genre,
                year: Number(year),
                images: filesPath,
                userId: req.user._id, 
            });

            res.status(201).json(book);
        } catch (err) {
            res.status(400).json({ message: "Ошибка при добавлении книги: " + err.message });
        }
    }

    
    async Update(req, res) {
        try {
            const { id } = req.params;
            const book = await Book.findById(id);

            if (!book) {
                return res.status(404).json({ message: "Книга не найдена" });
            }

            
            if (book.userId.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: "Нет прав для редактирования этой книги" });
            }

            const { title, author, genre, year } = req.body;

            
            let updatedImages = book.images;
            if (req.files && req.files.images) {
                
                if (fileService.deleteFile && book.images.length > 0) {
                    for (const oldFile of book.images) {
                        await fileService.deleteFile(oldFile);
                    }
                }

                updatedImages = [];
                const files = Array.isArray(req.files.images)
                    ? req.files.images
                    : [req.files.images];

                for (const file of files) {
                    const checkFile = await fileService.saveFile(file);
                    updatedImages.push(checkFile);
                }
            }

            const updatedBook = await Book.findByIdAndUpdate(
                id,
                {
                    title: title || book.title,
                    author: author || book.author,
                    genre: genre || book.genre,
                    year: year ? Number(year) : book.year,
                    images: updatedImages,
                },
                { new: true, runValidators: true }
            );

            res.status(200).json(updatedBook);
        } catch (err) {
            res.status(400).json({ message: "Ошибка при обновлении книги: " + err.message });
        }
    }

    
    async Delete(req, res) {
        try {
            const { id } = req.params;
            const book = await Book.findById(id);

            if (!book) {
                return res.status(404).json({ message: "Книга не найдена" });
            }

            
            if (book.userId.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: "Нет прав для удаления этой книги" });
            }

            
            if (book.images && book.images.length > 0) {
                for (const fileName of book.images) {
                    await fileService.deleteFile(fileName);
                }
            }

            await Book.findByIdAndDelete(id);
            res.status(200).json({ message: "Книга и её обложки успешно удалены" });
        } catch (err) {
            res.status(500).json({ message: "Ошибка при удалении книги: " + err.message });
        }
    }
}

export default new BookController();
