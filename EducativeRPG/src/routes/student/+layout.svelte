<script>
	let { children } = $props();

	let menuDialog;

	let closeMenu = () => {
		menuDialog.close();
		document.getElementById('game-canvas').tabindex="0";
	}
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
			<div class="menu-header">
				<h1 class="menu-title">MENÜ</h1>
				<button class="header-button" onclick={ () => closeMenu() }><b>X</b></button>
			</div>

			<div class="menu-item-container">
				<ul>
					<li class="menu-item"><button class="menu-dialog-button"><b>DEVAM ET</b></button></li>
					<li class="menu-item"><button class="menu-dialog-button"><b>KAYDET</b></button></li>
					<li class="menu-item"><button class="menu-dialog-button"><b>AYARLAR</b></button></li>
					<li class="menu-item"><button class="menu-dialog-button"><b>ÇIKIŞ YAP</b></button></li>
				</ul>
			</div>

		</dialog>

		<div class="fixed-header">
			<button class="menu-button" onclick={ () => menuDialog.showModal() }><img src="/mini-icons/menu.png" alt="couldn't load image ..." class="mini-icon"></button>
		</div>

		{@render children()}
	</div>
</div>
