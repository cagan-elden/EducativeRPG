<script>
	let { children } = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href="css/style.css">
	<link rel="stylesheet" href="css/crud.css">

	<link rel="icon" href="icons/favicon.svg" />
	<title>öğretmen crud sayfası</title>
</svelte:head>

<div class="container">
    <div class="crud-container">
        <div class="left">
            <div class="crud-header">
                <h1>CRUD Sayfası</h1>
            </div>

            <div class="menu">
                <ul>
                    <li><a href="#">anasayfa</a></li>
                    <li><a href="#">soru ekle</a></li>
                    <li><a href="#">soru havuzu</a></li>
                </ul>
            </div>
        </div>

        <div class="right">
            {@render children()}
        </div>
    </div>
</div>
