import { auth } from "./src/auth"

export default auth((req) => {
  if (!req.auth?.user) {
    return Response.redirect(new URL("/signin", req.url))
  }
})

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/admin/:path*",
  ],
}
