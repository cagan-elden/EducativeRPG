<script>
    let { data }    = $props();
    let { teacher } = data;
</script>

<div class="crud-header">
    <h1>CRUD - Öğretmen Anasayfası</h1>
</div>

<div class="crud-body">
    <div class="account-info">
        <b>hocalık alanı</b> : { teacher[0].teacher_profession }
    </div>
</div>