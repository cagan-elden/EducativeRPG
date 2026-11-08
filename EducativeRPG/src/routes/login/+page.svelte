<script>
	import { enhance } from "$app/forms";
    let { form } = $props();
</script>

<div class="form-container">
    <div class="form-header">
        <h2>Giriş Yap</h2>
    </div>
    
    <div class="form-body">
        <form action="?/login" method="post" use:enhance>
            <input type="text" name="key" class="login-input-field" placeholder="kodunuzu giriniz ...">
            <input type="password" name="password" class="login-input-field" placeholder="şifrenizi giriniz ...">

            <input type="submit" class="submit-field" value="giriş yap">
        </form>
    </div>
</div>