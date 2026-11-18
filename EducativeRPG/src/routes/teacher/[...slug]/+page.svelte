<script>
    let { data }    = $props();
    let { teacher } = data;
</script>

<div class="crud-header">
    <h1>anasayfa</h1>
</div>

<div class="crud-body">
    <div class="account-info">
        <b>alan</b> : { teacher[0].teacher_profession }
    </div>
</div>