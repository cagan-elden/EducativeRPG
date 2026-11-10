import { fail, redirect } from '@sveltejs/kit';
import conn from '#lib/server/db.js';

export const actions = {
    login: async ({ request, cookies }) => {
        const data = await request.formData();

        // don't forget to use base64 encryption afterwards
        const userKey = data.get('key');
        const password = data.get('password');

        const honeypotLayer = [
            data.get('email'),
            data.get('id'),
            data.get('secret')
        ];

        if (honeypotLayer[0] || honeypotLayer[1] || honeypotLayer[2]) {
            throw redirect(303, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
        }

        const user = await conn`SELECT "userKey", "userPassword", "userStatus" FROM users WHERE "userKey"=${ userKey } AND "userPassword"=${ password }`;

        if (!user[0]) { return fail(303, { noUserFound: true }); }
        if (user[0].userKey && user[0].userPassword) {
            cookies.set(
                'session', crypto.randomUUID(),
                {
                    path: '/',
                    httpOnly: true,
                    sameSite: 'strict',
                    secure: process.env.NODE_ENV === 'production',
                    maxAge: 60 * 60 * 24 * 7 // meaning 7 days
                }
            );
        }

        if (user[0].userStatus == 'teacher') { throw redirect(303, '/teacherPortal'); }

        throw redirect(303, '/student');
    }
}