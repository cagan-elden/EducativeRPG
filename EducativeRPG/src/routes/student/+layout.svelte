<script>
	let { children } = $props();

	let menuDialog;
</script>

<svelte:head>
	<link rel="stylesheet" href="css/style.css">
	<link rel="stylesheet" href="css/crud.css">
	<link rel="stylesheet" href="css/game.css">

	<link rel="icon" href="icons/favicon.svg" />
	<title>EducativeRPG - oyun</title>
</svelte:head>

<div class="container">
	<div class="content-container">
		<dialog class="menu-dialog" bind:this={ menuDialog }>
			<h1 class="menu-title">Menü</h1>

			<ul>
				<li class="menu-item"><button class="menu-dialog-button">DEVAM ET</button></li>
				<li class="menu-item"><button class="menu-dialog-button">KAYDET</button></li>
				<li class="menu-item"><button class="menu-dialog-button">AYARLAR</button></li>
				<li class="menu-item"><button class="menu-dialog-button">ÇIK</button></li>
			</ul>

		</dialog>

		<div class="fixed-header">
			<button class="menu-button" onclick={ menuDialog.showModal() }><img src="/mini-icons/menu.png" alt="couldn't load image ..." class="mini-icon"></button>
		</div>

		{@render children()}
	</div>
</div>
