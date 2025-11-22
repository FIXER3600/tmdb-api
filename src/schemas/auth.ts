import { z } from 'zod';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().regex(emailRegex, { message: 'Email inválido' }),
  password: z.string().min(6),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = registerSchema.pick({ email: true, password: true });

export type LoginInput = z.infer<typeof loginSchema>;

export interface AuthResponse {
  token: string;
}



