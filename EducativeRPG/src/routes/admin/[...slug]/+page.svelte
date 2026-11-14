<script>
	import { goto } from '$app/navigation';

    const { data } = $props();
    const { teacherNum, studentNum } = data;
</script>

<div class="crud-header">
    <h1>anasayfa</h1>
</div>

<div class="crud-body">
    <div class="card">
        <div class="card-header">
            <h2>hesap bilgisi</h2>
        </div>

        <div class="card-body">
            <span><strong>hoca</strong> : { teacherNum }</span>
            <span><strong>öğrenci</strong> : { studentNum }</span>
        </div>

        <button class="redirect-button" onclick={goto("/admin/accountManagement")}>hesap yönetimine git</button>
    </div>

    <!-- sonra düzenle -->
    <div class="card">
        <div class="card-header">
            <h2>soru dağılımı</h2>
        </div>

        <div class="card-body">
            <span><strong>total soru sayısı</strong> : 27</span>

            <ul class="card-list">
                <li><a href="/admin/questionBank/literature">edebiyat</a> : 25</li>
                <li><a href="/admin/questionBank/french">fransızca</a> : 17</li>
                <li><a href="/admin/questionBank/history">tarih</a> : 10</li>
                <li><a href="/admin/questionBank/geography">coğrafya</a> : 21</li>
                <li><a href="/admin/questionBank/mathematics">matematik</a> : 42</li>
                <li><a href="/admin/questionBank/physics">fizik</a> : 31</li>
                <li><a href="/admin/questionBank/chemistry">kimya</a> : 51</li>
                <li><a href="/admin/questionBank/biology">biyoloji</a> : 61</li>
            </ul>
        </div>

        <button class="redirect-button" onclick={goto("/admin/questionPool")}>soru havuzuna git</button>
    </div>
</div>