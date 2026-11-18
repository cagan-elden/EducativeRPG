import conn from '#lib/server/db.js';
import generatePassword from '#lib/tools/passwordGenerator.js';
import bcrypt from 'bcrypt';

export async function load({ url }) {
    // url params
    const userType    = url.searchParams.get('type') || 'student';
    const searchQuery = url.searchParams.get('q') || '';
    
    // data fetching checks
    let users = [];
    if (userType === 'teacher') {

        if (searchQuery) {
            users = await conn`SELECT * FROM teachers WHERE teacher_key ILIKE ${'%' + searchQuery + '%'} ORDER BY teacher_id DESC LIMIT 6`;
        } else {
            users = await conn`SELECT * FROM teachers ORDER BY teacher_id DESC LIMIT 6`;
        }

    } else {

        if (searchQuery) {
            users = await conn`SELECT * FROM students WHERE student_key ILIKE ${'%' + searchQuery + '%'} ORDER BY student_id DESC LIMIT 6`;
        } else {
            users = await conn`SELECT * FROM students ORDER BY student_id DESC LIMIT 6`;
        }
        
    }
    
    const studentRowCount = await conn`SELECT COUNT(*) AS rows FROM students`;
    const studentNum = studentRowCount[0].rows;

    const teacherRowCount = await conn`SELECT COUNT(*) AS rows FROM teachers`;
    const teacherNum = teacherRowCount[0].rows;

    return { users, userType, studentNum, teacherNum, searchQuery };
}

// POST request handling
export const actions = {
    generateStudents: async({ request }) => {
        const data = await request.formData();

        const studentClass = data.get('studentClass');
        const studentNum   = parseInt(data.get('studentNum'));

        if (studentNum < 1 || studentNum > 40) { return { success : false }; }

        let studentKey, studentPassword, hash, session;

        let userId;
        let loginDetails = [];

        await conn.begin(async execSQL => {
            for (let i= 0; i < studentNum; i++) {
                studentKey = studentClass + (1000-i).toString();
                studentPassword = generatePassword(16, { symbols: false });

                loginDetails.push({
                    key : studentKey,
                    password : studentPassword
                });

                hash    = await bcrypt.hash(studentPassword, 10);
                session = crypto.randomUUID();
                
                let [query] = await execSQL`INSERT INTO users (user_key, user_password, user_status) VALUES (${ studentKey }, ${ hash }, 'student') RETURNING user_id`;
                userId = query.user_id;

                await execSQL`INSERT INTO sessions (session_user_id, session_value) VALUES (${ userId }, ${ session })`;
                await execSQL`INSERT INTO students (student_key, student_user_id) VALUES (${ studentKey }, ${ userId })`;
            }
        });


        return { success : true, loginDetails };
    },

    createTeacher: async({ request }) => {
        const data = await request.formData();

        // POST details
        const teacherKey        = data.get('teacherCode');
        const teacherProfession = data.get('teacherProfession');

        // security check
        const validProfessions = ['french', 'mathematics', 'science'];
        if (!validProfessions.includes(teacherProfession)) { return { success : false }; }

        const teacherPassword = generatePassword(16, { symbols: false });
        const session         = crypto.randomUUID();

        const loginDetails = [
            {
                key: teacherKey,
                password: teacherPassword
            }
        ];

        const hash = await bcrypt.hash(teacherPassword, 10);

        await conn.begin(async execSQL => {
            const [query] = await execSQL`INSERT INTO users (user_key, user_password, user_status) VALUES (${ teacherKey }, ${ hash }, 'teacher') RETURNING user_id`;
            const userId = query.user_id;

            await execSQL`INSERT INTO sessions (session_user_id, session_value) VALUES (${ userId }, ${ session })`;
            await execSQL`INSERT INTO teachers (teacher_key, teacher_user_id, teacher_profession) VALUES (${ teacherKey }, ${ userId }, ${ teacherProfession })`;
        });

        return { success : true, loginDetails };
    }
}