import conn from '#lib/server/db.js';

export async function load({ cookies }) {
    const sessionValue = cookies.get("session");

    // teacher details
    const [userData]    = await conn`SELECT session_user_id FROM sessions WHERE session_value=${ sessionValue }`;
    const [teacherData] = await conn`SELECT teacher_profession FROM teachers WHERE teacher_user_id=${ userData.session_user_id }`;

    // subject details
    const subjects = await conn`SELECT
        s.*, COUNT(q.*) AS question_count
        
        FROM subjects s
        LEFT JOIN questions q ON q.question_subject_id = s.subject_id
        
        WHERE s.subject_lesson=${ teacherData.teacher_profession }
    
        GROUP BY s.subject_id
    `;

    return { subjects };
}

export const actions = {
    createSubject: async({ cookies, request }) => {
        const sessionValue = cookies.get("session");
        const data = await request.formData();

        const subjectName = data.get('subjectName');
        const skillName   = data.get('skillName');
            
        const [userData]    = await conn`SELECT session_user_id FROM sessions WHERE session_value=${ sessionValue }`;
        const [teacherData] = await conn`SELECT teacher_profession FROM teachers WHERE teacher_user_id=${ userData.session_user_id }`;

        const [query]  = await conn`INSERT INTO subjects (subject_title, subject_lesson) VALUES (${ subjectName }, ${ teacherData.teacher_profession }) RETURNING subject_id`;
        const query2 = await conn`INSERT INTO skills (skill_name, skill_subject_id) VALUES (${skillName}, ${ query.subject_id })`;

        return { success : true };
    }
}