import { redirect } from "@sveltejs/kit";
import conn from "#lib/server/db.js";

export async function handle({ event, resolve }) {
    const sessionValue = event.cookies.get("session");
    event.locals.user = null;

    if (sessionValue) {
        const dbSession = await conn`SELECT session_user_id FROM sessions WHERE session_value=${ sessionValue }`;

        if (dbSession.length > 0) {
            const userDetail = await conn`SELECT user_status FROM users WHERE user_id=${ dbSession[0].session_user_id }`;

            const user_status = userDetail[0].user_status;

            switch (user_status) {
                case 'admin':
                case 'teacher':
                case 'student':
                    event.locals.user = { role : user_status }
                    break;
                default:
                    event.locals.user = null;
                    break;
            }
        }
    }

    if (event.url.pathname.startsWith('/admin') && (event.locals.user?.role !== 'admin')) { throw redirect(303, '/home'); }
    else if ((event.url.pathname.startsWith('/teacher') && event.locals.user?.role !== 'teacher') && (event.url.pathname.startsWith('/teacher') && event.locals.user?.role !== 'admin')) { throw redirect(303, '/home'); }
    else if (event.url.pathname.startsWith('/student') && !event.locals.user?.role) { throw redirect(303, '/home'); }

    return await resolve(event);
}