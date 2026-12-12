import { getToken } from "next-auth/jwt";

export const apiCookie = "api_access_token";
export const apiSalt = "swagger-bearer";

// Read each source independently so a session cookie cannot mask a bearer header.
export async function readApiToken(headers: Headers) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) return null;
  const authorization = headers.get("authorization");
  const options = { secret, salt: apiSalt, cookieName: apiCookie };
  if (authorization) {
    const token = await getToken({ ...options, req: { headers: { authorization } } });
    if (token) return { token, source: "bearer-header" as const };
  }
  const cookie = headers.get("cookie");
  if (!cookie) return null;
  const token = await getToken({ ...options, req: { headers: { cookie } } });
  return token ? { token, source: "api-cookie" as const } : null;
}
