import conn from "#lib/server/db.js";

export async function load() {
    let query = await conn`SELECT COUNT(*) as rows FROM users WHERE user_status='student'`;
    const studentNum = query[0].rows;

    query = await conn`SELECT COUNT(*) as rows FROM users WHERE user_status='teacher'`;
    const teacherNum = query[0].rows;

    return { teacherNum, studentNum };
}