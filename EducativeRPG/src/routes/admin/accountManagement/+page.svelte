<script>
    import millisToHours from "#lib/tools/timeConversion.js";
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import { enhance } from "$app/forms";

    let { data, form } = $props();

    // data from db
    let users      = $derived(data.users);
    let studentNum = $derived(data.studentNum);
    let teacherNum = $derived(data.teacherNum);
    
    // element data
    let userType    = $derived(data.userType);
    let searchInput = $derived(data.searchQuery || '');

    // dialog elements
    let studentDialog, teacherDialog, jsonDialog;

    // data handlers
    let reactiveUserTypeHandler = (event) => {
        const userType = event.target.value;
        goto(`?type=${userType}`, { invalidateAll: true });
    }

    let reactiveSearchHandler = () => {
        const params = new URLSearchParams(page.url.search);

        if (searchInput.trim()) {
            params.set('q', searchInput.trim());
        } else {
            params.delete('q');
        }

        goto(`?${params.toString()}`, { invalidateAll: true });
    }
</script>

<div class="crud-header">
    <h1>hesap yönetimi</h1>
</div>

<div class="crud-body">
    <!-- öğrenci oluşturma -->
    <dialog class="crud-dialog" bind:this={ studentDialog }>
        <div class="dialog-header">
            <h2>öğrenci oluştur</h2>
        </div>
        <div class="dialog-body">
            <form action="?/generateStudents"
                use:enhance={() => {
                    return async ({ result, update }) => {
                        if (result.type === 'success') {
                            studentDialog.close();
                            await update();
                            jsonDialog.showModal();
                        }
                    };
                }}
            method="post">
                <input type="text" name="studentClass" placeholder="sınıf karakteri girin">
                <input type="number" min="1" max="40" name="studentNum" placeholder="öğrenci sayısı girin">
                <button type="submit">oluştur</button>
            </form>
        </div>
    </dialog>

    <dialog class="crud-dialog" bind:this={ teacherDialog }>
        <div class="dialog-header">
            <h2>öğretmen ekle</h2>
        </div>
        <div class="dialog-body">
            <form action="?/createTeacher"
                use:enhance={() => {
                    return async ({ result, update }) => {
                        if (result.type === 'success') {
                            teacherDialog.close();
                            await update();
                            jsonDialog.showModal();
                        }
                    };
                }}
            method="post">
                <input type="text" name="teacherCode" placeholder="öğretmen kodu belirleyin ...">
                <select name="teacherProfession" id="adminTeacherSelect">
                    <option value="french">fransızca</option>
                    <option value="mathematics">matematik</option>
                    <option value="science">fen</option>
                </select>
                <button type="submit">oluştur</button>
            </form>
        </div>
    </dialog>

    <dialog class="crud-dialog" bind:this={ jsonDialog }>
        <div class="dialog-header">
            <h2>hesap bilgileri</h2>
        </div>

        <div class="dialog-body">
            <em class="dialog-info">hesap verilerine daha sonra erişilemez, verileri <strong>kopyalayın</strong> ...</em>

            <textarea name="loginInfo" id="loginInfo" value={ form?.loginDetails ? JSON.stringify(form.loginDetails, null, 2) : '' } disabled></textarea>
        </div>
    </dialog>

    <div class="column-direction">
        <div class="crud-info">
            <span><strong>öğrenci sayısı:</strong> { studentNum }</span>
            <span><strong>öğretmen sayısı:</strong> { teacherNum }</span>

            <div class="crud-data-handler">

                <div class="data-left">
                    <input type="text" class="search-bar" bind:value={searchInput} onkeydown={ (e) => e.key === 'Enter' && reactiveSearchHandler() } placeholder="kullanıcı kodu girin">
                    <button type="submit" class="search-button" onclick={ reactiveSearchHandler }>sorgula</button>
                </div>

                <div class="data-right">
                    <select name="user-type" id="user-type" value={ userType } onchange={ reactiveUserTypeHandler }>
                        <option value="student">öğrenci</option>
                        <option value="teacher">öğretmen</option>
                    </select>
                </div>
                
            </div>
        </div>

        <div class="table-container">
            <table class="crud-table">
                <thead>
                    <tr>
                        <th>kullanıcı kodu</th>
                        {#if userType === 'student'}
                            <th>doğru sayısı</th>
                            <th>yanlış sayısı</th>
                            <th>çözüm sayısı</th>
                            <th>oyun süresi</th>
                            <th>ders süresi</th>
                        {:else}
                            <th>ders</th>
                        {/if}
                    </tr>
                </thead>
                <tbody>
                    {#if userType === 'student'}
                        {#each users as student}
                            <tr>
                                <td>{ student.student_key }</td>
                                <td>{ student.student_right_num }</td>
                                <td>{ student.student_wrong_num }</td>
                                <td>{ student.student_right_num + student.student_wrong_num }</td>
                                <td>{ millisToHours(student.student_total_playtime).hours }s {millisToHours(student.student_total_playtime).minutes }dk</td>
                                <td>{ millisToHours(student.student_total_studytime).hours }s {millisToHours(student.student_total_studytime).minutes}dk</td>
                            </tr>
                        {/each}
                    {:else}
                        {#each users as teacher}
                            <tr>
                                <td>{ teacher.teacher_key }</td>
                                <td>{ teacher.teacher_profession }</td>
                            </tr>
                        {/each}
                    {/if}
                </tbody>
            </table>
        </div>

        <div class="crud-script-buttons">
            <button type="submit" id="add-students" onclick={() => studentDialog.showModal() }>öğrenci oluştur</button>
            <button type="submit" id="add-teachers" onclick={() => teacherDialog.showModal() }>öğretmen ekle</button>
        </div>
    </div>
</div>