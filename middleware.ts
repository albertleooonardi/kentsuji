import { NextResponse, type NextRequest } from 'next/server'
// import { createServerClient, type CookieOptions } from '@supabase/ssr'

export async function middleware(request: NextRequest) {
    // TEMPORARY: Middleware disabled until @supabase/ssr is installed
    // Run: npm install @supabase/ssr
    // Then uncomment the code below

    return NextResponse.next()

    /* 
    let response = NextResponse.next({
        request: {
            headers: request.headers,
        },
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                get(name: string) {
                    return request.cookies.get(name)?.value
                },
                set(name: string, value: string, options: CookieOptions) {
                    request.cookies.set({
                        name,
                        value,
                        ...options,
                    })
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    })
                    response.cookies.set({
                        name,
                        value,
                        ...options,
                    })
                },
                remove(name: string, options: CookieOptions) {
                    request.cookies.set({
                        name,
                        value: '',
                        ...options,
                    })
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    })
                    response.cookies.set({
                        name,
                        value: '',
                        ...options,
                    })
                },
            },
        }
    )

    const { data: { session } } = await supabase.auth.getSession()

    // Redirect to login if accessing /app routes without authentication
    if (request.nextUrl.pathname.startsWith('/app') && !session) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    // Redirect to dashboard if accessing /login with authentication
    if (request.nextUrl.pathname === '/login' && session) {
        return NextResponse.redirect(new URL('/app', request.url))
    }

    return response
    */
}

export const config = {
    matcher: ['/app/:path*', '/login'],
}
