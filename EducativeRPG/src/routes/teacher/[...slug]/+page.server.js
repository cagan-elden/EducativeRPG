import conn from "#lib/server/db.js";

export async function load({ cookies }) {
    const sessionValue = cookies.get("session");

    // user details
    const sessionData = await conn`SELECT session_user_id FROM sessions WHERE session_value=${ sessionValue }`;
    const teacher = await conn`SELECT * FROM teachers WHERE teacher_user_id=${ sessionData[0].session_user_id }`;

    const subjects = await conn`SELECT * FROM subjects WHERE subject_lesson=${ teacher[0].teacher_profession }`;

    return { teacher, subjects };
}