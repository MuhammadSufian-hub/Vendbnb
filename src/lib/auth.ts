// Simple auth utilities for MVP
export type UserRole = "owner" | "admin" | "maker";

export interface AuthUser {
  email: string;
  role: UserRole;
}

export function login(email: string, role: UserRole) {
  const user: AuthUser = { email, role };
  localStorage.setItem("vendbnb_user", JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem("vendbnb_user");
}

export function getUser(): AuthUser | null {
  const user = localStorage.getItem("vendbnb_user");
  if (!user) return null;
  try {
    return JSON.parse(user);
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getUser() !== null;
}

export function hasRole(role: UserRole): boolean {
  const user = getUser();
  return user?.role === role;
}