<script lang="ts">
  import Hero from "$lib/components/Hero.svelte";
  import Partners from "$lib/components/Partners.svelte";
  import HowItWorks from "$lib/components/HowItWorks.svelte";
  // import Features from "$lib/components/Features.svelte";
  import Trust from "$lib/components/Trust.svelte";
  import FromTheField from "$lib/components/FromTheField.svelte";
  import Team from "$lib/components/Team.svelte";
  import ClosingCTA from "$lib/components/ClosingCTA.svelte";

  let { data } = $props();
</script>

<Hero />
<Partners />
<HowItWorks />
<!-- <Features /> -->
<Trust />
<FromTheField posts={data.recentPosts} />
<Team />
<ClosingCTA />
