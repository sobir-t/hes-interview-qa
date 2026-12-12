import { auth } from '@/auth';
import { readApiToken } from '@/lib/api-token';
import { NextRequest, NextResponse } from 'next/server';


export async function GET(request: NextRequest) {
  const session = await auth();

  const api = await readApiToken(request.headers);
  const headerToken = api?.source === 'bearer-header' ? api.token : null;
  const cookieToken = api?.source === 'api-cookie' ? api.token : null;

  const source = session?.user
    ? 'session'
    : headerToken
      ? 'bearer-header'
      : cookieToken
        ? 'api-cookie'
        : null;

  const principal = session?.user
    ? {
        id: session.user.id ?? null,
        name: session.user.name ?? null,
        email: session.user.email ?? null,
      }
    : headerToken || cookieToken
      ? {
          id: headerToken?.sub ?? cookieToken?.sub ?? null,
          name: headerToken?.name ?? cookieToken?.name ?? null,
          email: headerToken?.email ?? cookieToken?.email ?? null,
        }
      : null;

  const authenticated = Boolean(source);

  return NextResponse.json(
    {
      authenticated,
      source,
      principal,
      checks: {
        session: Boolean(session?.user),
        bearerHeader: Boolean(headerToken),
        apiCookie: Boolean(cookieToken),
      },
    },
    { status: authenticated ? 200 : 401 },
  );
}
