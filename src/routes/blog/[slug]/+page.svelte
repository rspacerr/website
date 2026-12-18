<script>
	import '$lib/styles/post.scss';
  import '$lib/styles/markdown.scss'

	export let data;
	const { title, date, Content } = data;
</script>

<article class="markdown-body">
	<h1 class="blog-title">{title}</h1>
	<h5 class="date">Published: {date}</h5>
	<Content />
</article>