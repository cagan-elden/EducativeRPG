<script>
    import millisToHours from "#lib/tools/timeConversion.js";

    let { data } = $props();
    const { students, studentNum, teacherNum } = data;
</script>

<div class="crud-header">
    <h1>hesap yönetimi</h1>
</div>

<div class="crud-body">
    <div class="column-direction">
        <div class="crud-info">
            <span><strong>öğrenci sayısı:</strong>{ studentNum }</span>
            <span><strong>öğretmen sayısı:</strong>{ teacherNum }</span>

            <div class="crud-data-handler">
                <div class="data-left">
                    <input type="text" class="search-bar" placeholder="kullanıcı kodu girin">
                    <button type="submit" class="search-button" >sorgula</button>
                </div>
                <div class="data-right">
                    <select name="user-type" id="user-type">
                        <option value="student">öğrenci</option>
                        <option value="teacher">öğretmen</option>
                    </select>
                </div>
            </div>
        </div>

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

        <div class="crud-script-buttons">
            <button type="submit" id="add-students">öğrenci oluştur</button>
            <button type="submit" id="add-teachers">öğretmen ekle</button>
        </div>
    </div>
</div>