import { fail, redirect } from '@sveltejs/kit';
import conn from '#lib/server/db.js';
import bcrypt from 'bcrypt';

export const actions = {
    login: async ({ request, cookies, event }) => {
        const data = await request.formData();

        // don't forget to use encryption methods afterwards
        const userKey = data.get('key');
        const password = data.get('password');

        const honeypotLayer = [
            data.get('email'),
            data.get('id'),
            data.get('secret')
        ];

        // honeypot protection against hacking attempts (rickrolling them)
        if (honeypotLayer[0] || honeypotLayer[1] || honeypotLayer[2]) {
            throw redirect(303, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
        }

        // retrieving the hash & checking if the account exists
        const passwordHash = await conn`SELECT user_password FROM users WHERE user_key=${ userKey }`;
        if (!passwordHash[0]) { return fail(303, { noUserFound: true }); }

        // checking passwords
        const passwordCheck = await bcrypt.compare(password, passwordHash[0].user_password);
        if (!passwordCheck) { return fail(303, { wrongPassword: true }); }

        const user = await conn`SELECT user_id, user_key, user_password, user_status FROM users WHERE user_key=${ userKey }`;

        const dbSession = await conn`SELECT session_value FROM sessions WHERE session_user_id=${ user[0].user_id }`;
        const sessionValueStr = dbSession[0].session_value;

        if (user[0].user_key && user[0].user_password) {
            cookies.set(
                'session', sessionValueStr,
                {
                    path: '/',
                    httpOnly: true,
                    sameSite: 'strict',
                    secure: process.env.NODE_ENV === 'production',
                    maxAge: 60 * 60 * 24 * 7 * 4 // meaning 4 weeks
                }
            );
        }

        if (user[0].user_status == 'admin') { throw redirect(303, '/admin'); }
        else if (user[0].user_status == 'teacher') { throw redirect(303, '/teacher'); }

        throw redirect(303, '/student');
    }
}