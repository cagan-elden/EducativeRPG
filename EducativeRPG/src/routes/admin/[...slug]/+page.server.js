import conn from "#lib/server/db.js";

export async function load() {
    let query = await conn`SELECT COUNT(*) as rows FROM students`;
    const studentNum = query[0].rows;

    query = await conn`SELECT COUNT(*) as rows FROM teachers`;
    const teacherNum = query[0].rows;

    return { teacherNum, studentNum };
}