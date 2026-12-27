<script>
    import { enhance } from "$app/forms";

    let { data } = $props();

    let subjects      = $derived(data.subjects);

    let subjectDialog = $state();
</script>

<div class="crud-header">
    <h1>soru havuzu - temalar</h1>
</div>

<div class="crud-body">
    <dialog class="crud-dialog" bind:this={ subjectDialog }>
        <div class="dialog-header">
            <h2>tema oluştur</h2>
        </div>
        
        <div class="dialog-body">
            <form method="POST" action="?/createSubject"
                use:enhance={() => {
                    return async ({ result, update }) => {
                        if (result.type === 'success') {
                            subjectDialog.close();
                            await update();
                        }
                    };
                }}>
                <input type="text" name="subjectName" placeholder="tema adı giriniz ...">
                <input type="text" name="skillName" placeholder="yetenek adı giriniz ...">
                <button type="submit">oluştur</button>
            </form>
        </div>
    </dialog>

    <div class="column-direction">
        <div class="table-container">
            <table class="crud-table">
                <thead>
                    <tr>
                        <th>tema adı</th>
                        <th>soru sayısı</th>
                    </tr>
                </thead>
                <tbody>
                    {#each subjects as subject}
                        <tr>
                            <td>
                                <a href="/teacher/questionPool/{ subject.subject_id }">{ subject.subject_title }</a>
                            </td>
                            <td>{ subject.question_count }</td>
                        </tr>
                    {/each}
                </tbody>
            </table>
        </div>

        <div class="crud-script-buttons">
            <button onclick={ subjectDialog.showModal() }>tema oluştur</button>
        </div>
    </div>
</div>