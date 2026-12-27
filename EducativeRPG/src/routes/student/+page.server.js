import conn from '#lib/server/db.js';

export async function load() {
    const questions = await conn`
        SELECT q.* FROM questions AS q
        INNER JOIN skills AS s

        ON q.question_subject_id=s.skill_subject_id`;

    const skills = await conn`SELECT * FROM skills`;
    
    return { questions, skills};
}

export const actions = {
    insertAnswer: async({ cookies, request }) => {
        const sessionValue = cookies.get('session');

        const data = await request.formData();

        const choiceId = Number(data.get('choiceId'));
        const questionId = Number(data.get('questionId'));

        // gets the user_id from sessions
        const [userData] = await conn`SELECT session_user_id FROM sessions WHERE session_value=${ sessionValue }`;
        
        const query = await conn`INSERT INTO answers (answer_question_id, answer_user_id, answer_choice_id) VALUES (${ questionId }, ${ userData.session_user_id }, ${ choiceId })`;

        return { success: true };
    }
}