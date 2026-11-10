<script>
	let { children } = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href="css/style.css">
	<link rel="stylesheet" href="css/crud.css">

	<link rel="icon" href="icons/favicon.svg" />
	<title>tubitak2204a proje</title> <!-- adı sonra değiştirmeyi unutma -->
</svelte:head>

<div class="container">
<div class="header">
		<div class="left">
			<ul>
				<li class="menu-item"><a href="/home">anasayfa</a></li>
				<li class="menu-item"><a href="/home">hakkımızda</a></li>
				<li class="menu-item"><a href="/home">kontroller</a></li>
			</ul>
		</div>
		<div class="right">
			<ul>
				<li class="menu-item"><a href="/login">giriş yap</a></li>
			</ul>
		</div>
	</div>

	<div class="content-container">
		{@render children()}
	</div>
</div>
