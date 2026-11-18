<script>
	let { children } = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href="css/style.css">
	<link rel="stylesheet" href="css/crud.css">

	<link rel="icon" href="icons/favicon.svg" />
	<title>EducativeRPG - öğretmen paneli</title>
</svelte:head>

<div class="container">
    <div class="crud-container">
        <div class="left">
            <div class="crud-header">
                <h1>öğretmen paneli</h1>
            </div>

            <div class="menu">
                <ul>
                    <li><a href="#">anasayfa</a></li>
                    <li><a href="#">soru ekle</a></li>
                    <li><a href="#">soru havuzu</a></li>
                </ul>
            </div>

            <div class="footer">
                <em class="footer-text">© 2026 Çağan Bora Eldenk</em>
            </div>
        </div>

        <div class="right">
            {@render children()}
        </div>
    </div>
</div>
