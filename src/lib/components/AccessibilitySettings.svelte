<script lang="ts">
  import { accessibility, announceForSR } from '$lib/services/accessibility'
  import { onMount } from 'svelte'

  let state
  const unsubscribe = accessibility.subscribe((s) => (state = s))

  onMount(() => {
    return () => unsubscribe()
  })

  function toggle(key: keyof typeof state) {
    accessibility.toggle(key)
    announceForSR(`${key.replace(/([A-Z])/g, ' $1')} ${state[key] ? 'off' : 'on'}`)
  }

</script>

<section aria-labelledby="accessibility-heading" class="accessibility-settings">
  <h3 id="accessibility-heading">Accessibility</h3>
  <ul>
    <li>
      <label>
        <input
          type="checkbox"
          aria-checked={state?.reducedMotion}
          on:change={() => toggle('reducedMotion')}
          checked={state?.reducedMotion}
        />
        Reduce motion
      </label>
    </li>
    <li>
      <label>
        <input
          type="checkbox"
          aria-checked={state?.highContrast}
          on:change={() => toggle('highContrast')}
          checked={state?.highContrast}
        />
        High contrast
      </label>
    </li>
    <li>
      <label>
        <input
          type="checkbox"
          aria-checked={state?.largeText}
          on:change={() => toggle('largeText')}
          checked={state?.largeText}
        />
        Larger text
      </label>
    </li>
    <li>
      <label>
        <input
          type="checkbox"
          aria-checked={state?.dyslexicFont}
          on:change={() => toggle('dyslexicFont')}
          checked={state?.dyslexicFont}
        />
        Dyslexic-friendly font
      </label>
    </li>
    <li>
      <label>
        <input
          type="checkbox"
          aria-checked={state?.captions}
          on:change={() => toggle('captions')}
          checked={state?.captions}
        />
        Captions/subtitles
      </label>
    </li>
  </ul>
</section>

<style>
  .accessibility-settings ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .accessibility-settings li {
    margin: 0.5rem 0;
  }
  .accessibility-settings input[type='checkbox'] {
    margin-right: 0.5rem;
    transform: scale(1.15);
  }
</style>
