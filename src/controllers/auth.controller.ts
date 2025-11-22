import { AppError } from "../middleware/error";
import { User } from "../models/user";
import { logLogin } from "../repositories/loginLogRepo";
import { createUser, findUserByEmail } from "../repositories/userRepo";
import { AuthResponse, LoginInput, loginSchema, RegisterInput, registerSchema } from "../schemas/auth";
import { signToken } from "../utils/jwt";
import { comparePassword, hashPassword } from "../utils/password";
import { Request, Response } from 'express';

export async function register(req: Request<User>, res: Response) {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) throw new AppError("Invalid data", 400);

  const { name, email, password }: RegisterInput = parsed.data;

  const existing = await findUserByEmail(email);
  if (existing) throw new AppError("Email already registered", 409);

  const pwHash = await hashPassword(password);
  const userId = await createUser(name, email, pwHash);

  res.status(201).json({ id: userId, name, email });
}

export async function login(req: Request<LoginInput>, res: Response<AuthResponse>) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) throw new AppError('Invalid credentials', 400);
  const { email, password } = parsed.data;

  const user = await findUserByEmail(email);
  if (!user) throw new AppError('Invalid credentials', 401);

  const ok = await comparePassword(password, user.passwordHash);
  if (!ok) throw new AppError('Invalid credentials', 401);

  const token = signToken({ userId: user.id });
  await logLogin(user.id, req.ip, req.headers['user-agent'] as string | undefined);
  res.json({ token });
}
