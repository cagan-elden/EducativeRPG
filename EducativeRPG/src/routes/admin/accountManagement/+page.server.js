import conn from "#lib/server/db.js";

export async function load() {
    const students = await conn`SELECT * FROM students ORDER BY student_id DESC LIMIT 12`;

    return { students };
}