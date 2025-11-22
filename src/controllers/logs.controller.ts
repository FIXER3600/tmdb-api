import { LoginLogsResponse, ViewLogsResponse } from "../models/logs";
import { listLoginLogs } from "../repositories/loginLogRepo";
import { listViewLogs } from "../repositories/viewLogRepo";
import { Request, Response } from 'express';

export async function getLoginLogs(req: Request, res: Response<LoginLogsResponse>) {
  const userId = (req as any).userId as number;
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 50);
  const {total,loginLogs} = await listLoginLogs(userId, page, limit);
  res.json({ page,total,loginLogs });
}

export async function getViewLogs(req: Request, res: Response<ViewLogsResponse>) {
  const userId = (req as any).userId as number;
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 50);
  const {viewLogs,total} = await listViewLogs(userId, page, limit);
  res.json({ page,total,viewLogs });
}
