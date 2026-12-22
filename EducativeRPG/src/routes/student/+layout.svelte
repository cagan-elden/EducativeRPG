<script>
	let { children } = $props();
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
		<div class="fixed-header">
			<button class="menu-button"><img src="/mini-icons/menu.png" alt="couldn't load image ..." class="mini-icon"></button>
		</div>

		{@render children()}
	</div>
</div>
