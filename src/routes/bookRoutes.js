import { Router } from "express";
import BookController from "../controllers/BookController.js";
import auth from "../middleware/auth.js";

const router = new Router();

router.get("/books", BookController.GetAll);
router.get("/books/:id", BookController.GetOne);
router.post("/books", auth.authUser, BookController.Create);
router.patch("/books/:id", auth.authUser, BookController.Update);
router.delete("/books/:id", auth.authUser, BookController.Delete);

export default router;
