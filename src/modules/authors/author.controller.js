import { Router } from "express";
import * as AS from "./author.service.js"

const authorsRouter = Router()

authorsRouter.post("/collection/authors",AS.createAuthorsCollection)
export default authorsRouter