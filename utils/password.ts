/**
 * Password hashing and verification is handled on the backend API server.
 */
export async function hashPassword(_password: string): Promise<string> {
  throw new Error("Password operations must be performed via backend API endpoints");
}

export async function comparePassword(
  _password: string,
  _hashedPassword: string
): Promise<boolean> {
  throw new Error("Password operations must be performed via backend API endpoints");
}
