import conn from "#lib/server/db.js";

export async function load({ cookies }) {
    const sessionValue = cookies.get("session");

    // user details
    const sessionData = await conn`SELECT session_user_id FROM sessions WHERE session_value=${ sessionValue }`;
    const teacher = await conn`SELECT * FROM teachers WHERE teacher_user_id=${ sessionData[0].session_user_id }`;

    // question & subject details
    const subjects = await conn`SELECT * FROM subjects WHERE subject_lesson=${ teacher[0].teacher_profession }`;
    const lastQuestion = await conn`SELECT
        q.question_text

        FROM questions q
        INNER JOIN subjects s ON q.question_subject_id = s.subject_id

        WHERE s.subject_lesson = ${ teacher[0].teacher_profession }

        ORDER BY q.question_id DESC LIMIT 1
    `;

    return { teacher, subjects, lastQuestion };
}

export const actions = {
    insertQuestion: async({ request }) => {
        const data = await request.formData();

        // frq & mcq related params
        const questionType    = data.get('questionType');
        const correctAnswer   = data.get('correctAnswer');
        const questionChoices = data.get('questionChoices');

        // static params
        const questionText    = data.get('questionText');
        const questionSubject = data.get('subject');

        // checking if somebody manipulated javascript for frq's
        if (questionType === 'frq' && correctAnswer != 0) { return { success : false }; }

        await conn`INSERT INTO questions 
            (question_text, question_choices, question_answer_id, question_subject_id)

            VALUES

            (${ questionText }, ${ questionChoices }, ${ correctAnswer }, ${ questionSubject })
        `;

        return { success : true }
    }
}