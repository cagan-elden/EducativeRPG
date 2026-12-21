import conn from '#lib/server/db.js';

export async function load() {
    const questions = await conn`
        SELECT q.* FROM questions AS q
        INNER JOIN subjects AS s

        ON q.question_subject_id=s.subject_id
        WHERE s.subject_lesson = 'mathematics' AND q.question_id=2`;
    
    return { questions };
}