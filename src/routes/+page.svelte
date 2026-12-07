<script lang="ts">
  import { categories, listings } from '$lib/catalog';
  let search = $state('');
  let category = $state('all');
  const filtered = $derived(listings.filter((l) => (category === 'all' || l.category === category) && (l.name + ' ' + l.summary).toLowerCase().includes(search.toLowerCase())));
</script>
<svelte:head>
  <title>Faucet.no | Discover, earn, learn</title>
  <meta name="description" content="An independent directory in progress for crypto faucets, rewards and safety education. Listings are not yet verified." />
  <meta name="robots" content="noindex,nofollow" />
</svelte:head>
<header><div class="shell head"><a class="brand" href="/" aria-label="Faucet.no home">◈ Faucet<span>.no</span></a><nav aria-label="Main navigation"><a href="#directory">Directory</a><a href="#safety">Safety</a><a href="#about">About</a></nav></div></header>
<main>
<section class="hero shell">
  <div class="eyebrow">Faucet.no 2.0 · Editorial preview</div>
  <h1>Explore crypto rewards.<br /><em>Know the risks.</em></h1>
  <p>A clearer way to discover faucets, rewards, wallets and crypto tools. We are reviewing historical entries before publishing recommendations.</p>
  <a class="cta" href="#directory">Browse the preview ↓</a>
</section>
<section class="shell" id="directory">
  <div class="section-head"><div><div class="eyebrow">Explore</div><h2>Directory preview</h2></div><span class="note">No entries verified yet</span></div>
  <div class="categories">{#each categories as item}<button class:active={category === item.slug} onclick={() => category = category === item.slug ? 'all' : item.slug}>{item.title}</button>{/each}<button class:active={category === 'all'} onclick={() => category = 'all'}>All</button></div>
  <label for="search">Search historical listings</label><input id="search" placeholder="Search by service name…" bind:value={search} />
  <div class="cards">{#each filtered as item}<article><div class="card-top"><strong>{item.name}</strong><span class="badge">Unverified</span></div><div class="category">{categories.find((c) => c.slug === item.category)?.title}</div><p>{item.summary}</p>{#if item.warning}<p class="warning">{item.warning}</p>{/if}<small>Last verified: Not yet reviewed</small></article>{:else}<p>No listings match these filters.</p>{/each}</div>
</section>
<section class="shell info" id="safety"><div><div class="eyebrow">Safety first</div><h2>Small rewards are not risk-free.</h2></div><p>Faucets and rewards platforms can involve tracking, deceptive advertisements, identity checks, changing payout rules and scams. Never share recovery phrases or send funds to unlock a promised payout. This preview is informational, not financial advice.</p></section>
<section class="shell info" id="about"><div><div class="eyebrow">Editorial policy</div><h2>Verification before promotion.</h2></div><p>Every listing starts as unverified. We will document review dates, payout restrictions, fees, geographic availability and potential affiliate relationships. Sponsored placement will be clearly labeled and will not determine safety assessments.</p></section>
</main>
<footer><div class="shell"><strong>Faucet.no</strong><span>Independent directory preview · No verified product endorsements</span></div></footer>
<style>
  :global(*){box-sizing:border-box}:global(html){scroll-behavior:smooth}:global(body){margin:0;background:#071c29;color:#eaf4f6;font-family:Inter,ui-sans-serif,system-ui,Arial,sans-serif;line-height:1.6}:global(a){color:inherit}.shell{width:min(1120px,calc(100% - 40px));margin:0 auto}header{border-bottom:1px solid #294451;background:#091f2a}.head{height:76px;display:flex;align-items:center;justify-content:space-between}.brand{font-size:1.65rem;font-weight:850;text-decoration:none;letter-spacing:-.06em}.brand span{color:#71e3c1}nav{display:flex;gap:26px}nav a{text-decoration:none;color:#afc9d3;font-size:.9rem}nav a:hover{color:#fff}.hero{padding:112px 0 100px}.eyebrow{text-transform:uppercase;letter-spacing:.18em;font-size:.73rem;color:#71e3c1;font-weight:750}h1{font-size:clamp(2.8rem,6vw,5.4rem);line-height:1.09;letter-spacing:-.06em;margin:22px 0}h1 em{font-style:normal;color:#71e3c1}.hero p{font-size:1.15rem;max-width:640px;color:#afc9d3}.cta{display:inline-block;margin-top:25px;border-radius:9px;background:#71e3c1;color:#06212b;text-decoration:none;padding:12px 20px;font-weight:750}.section-head{display:flex;align-items:end;justify-content:space-between;gap:20px}h2{font-size:clamp(1.8rem,3vw,2.7rem);line-height:1.2;letter-spacing:-.045em;margin:10px 0 28px}.note{color:#a8bdc5;font-size:.85rem}.categories{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 25px}button{background:#12313d;color:#c5e1e7;border:1px solid #2c515a;border-radius:99px;padding:9px 15px;cursor:pointer}button:hover,button.active{background:#71e3c1;border-color:#71e3c1;color:#06212b}label{display:block;font-size:.84rem;margin-bottom:6px;color:#b8d4db}input{width:100%;padding:14px;border:1px solid #355764;border-radius:10px;background:#0d2935;color:white;font:inherit}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:24px 0 100px}article{padding:22px;border:1px solid #274653;background:#0b2632;border-radius:13px}article p{color:#adc6cf;margin:12px 0 22px}article small{color:#819da6}.card-top{display:flex;justify-content:space-between;gap:8px;align-items:center}.badge{font-size:.7rem;white-space:nowrap;padding:4px 9px;background:#2f3325;color:#f8d890;border-radius:99px}.category{color:#71e3c1;font-size:.8rem;margin-top:8px}.warning{color:#ffcf9c}.info{padding:30px 0 80px;display:grid;grid-template-columns:1fr 1fr;gap:55px;border-top:1px solid #294451}.info p{color:#adc6cf}footer{padding:35px 0;background:#061720;border-top:1px solid #274653}footer .shell{display:flex;justify-content:space-between;gap:20px;color:#adc6cf}footer strong{color:#fff}@media(max-width:760px){.hero{padding:70px 0}.cards{grid-template-columns:1fr}.info{grid-template-columns:1fr;gap:0}.note{display:none}nav{gap:12px}footer .shell{flex-direction:column}}
</style>
