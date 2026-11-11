import { redirect } from "@sveltejs/kit";
import conn from "#lib/server/db.js";

export async function handle({ event, resolve }) {
    const sessionValue = event.cookies.get("session");
    event.locals.user = null;
    
    if (sessionValue) {
        const dbSession = await conn`SELECT session_user_id FROM sessions WHERE session_value=${ sessionValue }`;

        if (dbSession.length > 0) {
            const userDetail = await conn`SELECT user_status FROM users WHERE user_id=${ dbSession[0].session_user_id }`;

            // don't touch here unless you know what you're doing
            // since I store user_status as TEXT[] it causes a problem, I found this fix but don't toy a lot with it.
            const rawStatus = userDetail[0].user_status;
            const user_status = Array.isArray(rawStatus) ? rawStatus[0] : rawStatus;

            console.log("user status: " + user_status);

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
    else if (event.url.pathname.startsWith('/teacher') && event.locals.user?.role !== 'admin' && event.locals.user?.role !== 'teacher') { throw redirect(303, '/home'); }
    else if (event.url.pathname.startsWith('/student') && !event.locals.user?.role) { throw redirect(303, '/home'); }

    return await resolve(event);
}