import { Router } from "express";
import * as BS from "./book.service.js";

const bookRouter = Router();

bookRouter.post("/collection/books", BS.createBooks);
bookRouter.post("/collection/books/index", BS.createBookIndex);

bookRouter.post("/add", BS.addBook);
bookRouter.post("/batch", BS.addBatch);

bookRouter.patch("/future", BS.updateFutureBook);

bookRouter.get("/title", BS.findByTitle);
bookRouter.get("/year", BS.findBetweenYears);
bookRouter.get("/genre", BS.findByGenre);

bookRouter.get("/skip-limit", BS.skipLimit);

bookRouter.get("/year-integer", BS.yearInteger);
bookRouter.get("/exclude-genres", BS.excludeGenres);

bookRouter.delete("/before-year", BS.deleteBeforeYear);

bookRouter.get("/aggregate1", BS.aggregate1);
bookRouter.get("/aggregate2", BS.aggregate2);
bookRouter.get("/aggregate3", BS.aggregate3);
bookRouter.get("/aggregate4", BS.aggregate4);

export default bookRouter;