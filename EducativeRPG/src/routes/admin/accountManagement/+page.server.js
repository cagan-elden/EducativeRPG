import conn from "#lib/server/db.js";

export async function load({ url }) {
    // url params
    const userType    = url.searchParams.get('type') || 'student';
    const searchQuery = url.searchParams.get('q') || '';
    
    // data fetching checks
    let users = [];
    if (userType === 'teacher') {

        if (searchQuery) {
            users = await conn`SELECT * FROM teachers WHERE teacher_key ILIKE ${'%' + searchQuery + '%'} ORDER BY teacher_id DESC LIMIT 12`;
        } else {
            users = await conn`SELECT * FROM teachers ORDER BY teacher_id DESC LIMIT 12`;
        }

    } else {

        if (searchQuery) {
            users = await conn`SELECT * FROM students WHERE student_key ILIKE ${'%' + searchQuery + '%'} ORDER BY student_id DESC LIMIT 12`;
        } else {
            users = await conn`SELECT * FROM students ORDER BY student_id DESC LIMIT 12`;
        }
        
    }
    
    const studentRowCount = await conn`SELECT COUNT(*) AS rows FROM students`;
    const studentNum = studentRowCount[0].rows;

    const teacherRowCount = await conn`SELECT COUNT(*) AS rows FROM teachers`;
    const teacherNum = teacherRowCount[0].rows;

    return { users, userType, studentNum, teacherNum };
}