import { Router } from "express";
import { getLoginLogs, getViewLogs } from "../controllers/logs.controller";
import { authGuard } from "../middleware/auth";

export const logsRouter = Router();
logsRouter.get('/login', authGuard, getLoginLogs);
logsRouter.get('/views', authGuard, getViewLogs);
