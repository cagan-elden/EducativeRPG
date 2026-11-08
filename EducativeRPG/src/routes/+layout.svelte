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
	{@render children()}
</div>
