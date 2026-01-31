import { Router } from "express";
import * as controller from "./log.service.js"

const logsRouter = Router()

logsRouter.post("/logs/capped",controller.createCapped)
logsRouter.post("/logs",controller.addLog)


export default logsRouter