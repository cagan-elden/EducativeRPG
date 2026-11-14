<script>
    import millisToHours from "#lib/tools/timeConversion.js";

    let { data } = $props();
    const { students } = data;
</script>

<div class="crud-header">
    <h1>hesap yönetimi</h1>
</div>

<div class="crud-body">
    <table class="crud-table">
        <thead>
            <tr>
                <th>kullanıcı kodu</th>
                <th>doğru sayısı</th>
                <th>yanlış sayısı</th>
                <th>çözüm sayısı</th>
                <th>oyun süresi</th>
                <th>ders süresi</th>
            </tr>
        </thead>
        <tbody>
            {#each students as student}
                <tr>
                    <td>{ student.student_key }</td>
                    <td>{ student.student_right_num }</td>
                    <td>{ student.student_wrong_num }</td>
                    <td>{ student.student_right_num + student.student_wrong_num }</td>
                    <td>{ millisToHours(student.student_total_playtime).hours }s {millisToHours(student.student_total_playtime).minutes }dk</td>
                    <td>{ millisToHours(student.student_total_studytime).hours }s {millisToHours(student.student_total_playtime).minutes}dk</td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>