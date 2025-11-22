export interface BaseLog {
  id: number;
  userId: number;
  tmdbMovieId?: number; 
}
export interface ViewLog extends BaseLog {
  viewedAt: Date;
}

export interface LoginLog extends BaseLog {
  loggedAt: Date;
}

export interface ViewLogsResponse {
  page: number;
  total: number;
  viewLogs: ViewLog[];
}

export interface LoginLogsResponse {
  page: number;
  total: number;
  loginLogs: LoginLog[];
}
