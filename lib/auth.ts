import { cookies } from 'next/headers';
import { user } from './data';

export const SESSION_COOKIE = 'session';

export const isAuthenticated = (): boolean => {
  const cookieStore = cookies();
  const session = cookieStore.get(SESSION_COOKIE);
  return session?.value === 'true';
};

export const login = (email: string, password: string): boolean => {
  if (email === user.email && password === user.password) {
    const cookieStore = cookies();
    cookieStore.set(SESSION_COOKIE, 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });
    return true;
  }
  return false;
};

export const logout = (): void => {
  const cookieStore = cookies();
  cookieStore.delete(SESSION_COOKIE);
};

export const getUser = () => {
  if (isAuthenticated()) {
    return { email: user.email, name: user.name };
  }
  return null;
};