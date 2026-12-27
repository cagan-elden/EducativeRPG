import conn from '#lib/server/db.js';

export async function load() {
    const questions = await conn`
        SELECT q.* FROM questions AS q
        INNER JOIN skills AS s

        ON q.question_subject_id=s.skill_subject_id`;

    const skills = await conn`SELECT * FROM skills`;
    
    return { questions, skills};
}