import { SignJWT } from 'jose';

const SECRET = new TextEncoder().encode(
  process.env['JWT_SECRET'] ?? 'default-secret'
);

const EXPIRATION_TIME = '1d';

const createToken = async (userId: number): Promise<string> => {
  return await new SignJWT({ id: userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime(EXPIRATION_TIME)
    .sign(SECRET);
};

export { createToken };
