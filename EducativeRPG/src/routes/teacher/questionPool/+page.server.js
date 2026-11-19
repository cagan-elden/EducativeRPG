import conn from '#lib/server/db.js';

export async function load({ cookies }) {
    const sessionValue = cookies.get("session");

    const [userData]    = await conn`SELECT session_user_id FROM sessions WHERE session_value=${ sessionValue }`;
    const [teacherData] = await conn`SELECT teacher_profession FROM teachers WHERE teacher_user_id=${ userData.session_user_id }`;
    const subjects      = await conn`SELECT * FROM subjects WHERE subject_lesson=${ teacherData.teacher_profession }`;

    return { subjects };
}

export const actions = {
    createSubject: async({ cookies, request }) => {
        const sessionValue = cookies.get("session");
        const data = await request.formData();

        const subjectName = data.get('subjectName');
            
        const [userData]    = await conn`SELECT session_user_id FROM sessions WHERE session_value=${ sessionValue }`;
        const [teacherData] = await conn`SELECT teacher_profession FROM teachers WHERE teacher_user_id=${ userData.session_user_id }`;

        const query = await conn`INSERT INTO subjects (subject_title, subject_lesson) VALUES (${ subjectName }, ${ teacherData.teacher_profession })`;

        return { success : true };
    }
}