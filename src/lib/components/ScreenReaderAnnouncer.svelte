<script lang="ts">
  import { srMessage } from '$lib/services/accessibility'
  let message = ''
  const unsubscribe = srMessage.subscribe((m) => (message = m))
  import { onMount } from 'svelte'
  onMount(() => () => unsubscribe())
</script>

<div aria-live="polite" aria-atomic="true" class="sr-only" role="status">
  {message}
</div>

<style>
  .sr-only {
    position: absolute !important;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
</style>
