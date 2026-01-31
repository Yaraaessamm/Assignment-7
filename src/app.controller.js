import express from "express";
import { checkConnectionDB } from "./DB/connectionDB.js";
import authorRouter from "./modules/authors/author.controller.js";
import bookRouter from "./modules/books/book.controller.js";
import logsRouter from "./modules/logs/log.controller.js";

const port = 3000
const app = express();

const bootstrap = () => {

    app.use(express.json());
    checkConnectionDB();

     app.get("/", (req, res,next) => {
        res.send("welcome to my app 😍");
    });

    app.use("/books", bookRouter);
    app.use("/authors", authorRouter);
    app.use("/logs", logsRouter);

   

app.use("{/*demo}" , (req , res , next)=>{
        res.status(404).json({message:`url${req.originalUrl} NOT FOUND`})
    })
    app.listen(port , ()=>{
        console.log(`the server is runnig on port ${port} ❤️`);
    })


}

export default bootstrap