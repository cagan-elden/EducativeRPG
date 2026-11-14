<script>
	let { children } = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href="/css/style.css">
	<link rel="stylesheet" href="/css/crud.css">

	<link rel="icon" href="icons/favicon.svg" />
	<title>EducativeRPG - admin paneli</title>
</svelte:head>

<div class="container">
    <div class="crud-container">
        <div class="left">
            <div class="crud-header">
                <h1>admin paneli</h1>
            </div>

            <div class="menu">
                <ul>
                    <li><a href="/admin/home">anasayfa</a></li>
                    <li><a href="/admin/questionPool">soru havuzu</a></li>
                    <li><a href="/admin/dataManagement">veri yönetimi</a></li>
                    <li><a href="/admin/accountManagement">hesap yönetimi</a></li>

                    <li><h3>teknik bilgiler</h3></li>
                    <li><a href="https://github.com/cagan-elden/EducativeRPG" target='_blank'>github</a></li>
                    <li><a href="https://svelte.dev/docs/kit/introduction" target='_blank'>sveltekit docs</a></li>
                    <li><a href="https://github.com/porsager/postgres" target='_blank'>postgresjs docs</a></li>
                    <li><a href="https://www.npmjs.com/package/@caganelden/markdjs" target='_blank'>markdjs docs</a></li>
                </ul>
            </div>

            <div class="footer">
                <em class="footer-text">sveltekit <strong>v^3.0.0</strong> & postgresjs <strong>v^4.1.0</strong></em>
            </div>
        </div>

        <div class="right">
            {@render children()}
        </div>
    </div>
</div>
