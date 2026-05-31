<script lang="ts">
	let { data, form } = $props();
</script>

<form method="POST">
	<label>
		Title
		<input name="title" type="text" value={form?.title ?? ''} required />
	</label>
	<label>
		Priority (1–5)
		<input name="priority" type="number" min="1" max="5" value={form?.priority ?? 1} />
	</label>
	<button type="submit">Add task</button>
	{#if form?.error}
		<p style="color: red">{form.error}</p>
	{/if}
</form>

<h2>Tasks</h2>
{#if data.tasks.length === 0}
	<p>No tasks yet.</p>
{:else}
	<ul>
		{#each data.tasks as t (t.id)}
			<li>
				{t.title}
				<span style="color: gray">(priority: {t.priority})</span>
			</li>
		{/each}
	</ul>
{/if}
