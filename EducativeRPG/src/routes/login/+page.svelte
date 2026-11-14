<script>
	import { enhance } from "$app/forms";
    let { form } = $props();
</script>

<div class="align-center">
    <div class="form-container">
        <div class="form-header">
            <h2>Giriş Yap</h2>
        </div>
        
        <div class="form-body">
            <form action="?/login" method="post" use:enhance>
                <input type="text" name="key" class="login-input-field" placeholder="kodunuzu giriniz ...">
                <input type="password" name="password" class="login-input-field" placeholder="şifrenizi giriniz ...">

                <input type="text" name="email" class="login-input-field" id="email" placeholder="e-postanızı giriniz ...">
                <input type="text" name="id" class="login-input-field" id="id" placeholder="id'nizi giriniz ...">
                <input type="text" name="secret" class="login-input-field" id="secret" placeholder="secret'inizi giriniz ...">

                <input type="submit" class="submit-field" value="giriş yap">
            </form>
        </div>
    </div>
</div>