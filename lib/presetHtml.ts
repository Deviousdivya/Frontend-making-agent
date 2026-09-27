import { WebsiteScrapedData } from './types';

export function getPresetHtml(presetKey: string, data: WebsiteScrapedData): string {
  if (presetKey === 'stripe') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Stripe | Financial Infrastructure for the Internet</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #0A2540; color: #FFFFFF; }
    .mesh-gradient {
      background: radial-gradient(at 0% 0%, #635bff44 0px, transparent 50%),
                  radial-gradient(at 80% 20%, #00d4ff33 0px, transparent 40%),
                  radial-gradient(at 30% 70%, #ff5e9822 0px, transparent 50%);
    }
    .glass-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.12);
    }
  </style>
</head>
<body class="min-h-screen antialiased bg-[#0A2540] text-white selection:bg-[#635BFF] selection:text-white">
  <!-- Stripe Navbar -->
  <header class="sticky top-0 z-50 backdrop-blur-xl bg-[#0A2540]/80 border-b border-white/10">
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div class="flex items-center gap-10">
        <a href="#" class="flex items-center gap-2">
          <span class="text-2xl font-black tracking-tighter text-white">stripe</span>
        </a>
        <nav class="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-300">
          <a href="#products" class="hover:text-white transition">Products</a>
          <a href="#solutions" class="hover:text-white transition">Solutions</a>
          <a href="#developers" class="hover:text-white transition">Developers</a>
          <a href="#resources" class="hover:text-white transition">Resources</a>
          <a href="#pricing" class="hover:text-white transition">Pricing</a>
        </nav>
      </div>

      <div class="flex items-center gap-4">
        <button class="text-sm font-semibold text-slate-300 hover:text-white px-3 py-2">
          Sign in
        </button>
        <button class="text-sm font-bold px-5 py-2.5 rounded-full bg-[#635BFF] hover:bg-[#7a73ff] text-white shadow-lg shadow-[#635BFF]/30 transition transform hover:-translate-y-0.5">
          Contact sales →
        </button>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="relative pt-20 pb-28 px-6 overflow-hidden mesh-gradient">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div class="lg:col-span-7 space-y-6">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#635BFF]/20 text-[#00D4FF] border border-[#635BFF]/40">
          <span class="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse"></span>
          <span>Announcing Stripe Sessions 2026</span>
        </div>
        <h1 class="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-white">
          Financial infrastructure for the internet
        </h1>
        <p class="text-lg sm:text-xl text-slate-300 max-w-xl font-normal leading-relaxed">
          Millions of companies of all sizes—from startups to Fortune 500s—use Stripe’s software and APIs to accept payments, send payouts, and manage their businesses online.
        </p>
        <div class="flex flex-wrap items-center gap-4 pt-2">
          <button class="px-7 py-3.5 rounded-full bg-[#635BFF] hover:bg-[#736bff] text-white font-bold text-sm shadow-xl shadow-[#635BFF]/40 transition transform active:scale-95">
            Start now →
          </button>
          <button class="px-7 py-3.5 rounded-full glass-card hover:bg-white/10 text-white font-bold text-sm transition">
            Contact sales
          </button>
        </div>
      </div>

      <!-- Hero Visual: Simulated Payment Checkout UI -->
      <div class="lg:col-span-5 relative">
        <div class="glass-card rounded-2xl p-6 shadow-2xl space-y-5 border border-white/20">
          <div class="flex items-center justify-between border-b border-white/10 pb-4">
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded-full bg-rose-500/80"></span>
              <span class="w-3 h-3 rounded-full bg-amber-500/80"></span>
              <span class="w-3 h-3 rounded-full bg-emerald-500/80"></span>
            </div>
            <span class="text-xs font-mono text-slate-400">api.stripe.com/v1/charges</span>
          </div>

          <div class="bg-black/40 rounded-xl p-4 font-mono text-xs text-[#00D4FF] space-y-1">
            <p><span class="text-[#ff5e98]">const</span> payment = <span class="text-[#635BFF]">await</span> stripe.paymentIntents.<span class="text-amber-300">create</span>({</p>
            <p class="pl-4">amount: <span class="text-emerald-400">4999</span>,</p>
            <p class="pl-4">currency: <span class="text-emerald-400">'usd'</span>,</p>
            <p class="pl-4">automatic_payment_methods: { enabled: <span class="text-purple-400">true</span> }</p>
            <p>});</p>
          </div>

          <div class="bg-white rounded-xl p-4 text-slate-900 shadow-md">
            <div class="flex justify-between items-center text-sm font-bold mb-3">
              <span>Pro Subscription</span>
              <span class="text-[#635BFF]">$49.99</span>
            </div>
            <button class="w-full py-2.5 rounded-lg bg-[#635BFF] text-white text-xs font-bold shadow-md hover:bg-[#5349e8] transition">
              Pay with One-Click
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Social Proof Logos -->
  <section class="py-12 border-y border-white/10 bg-slate-950/40">
    <div class="max-w-7xl mx-auto px-6">
      <p class="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8">
        Trusted by ambitious brands worldwide
      </p>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-center text-center font-bold text-lg text-slate-400">
        <span class="hover:text-white transition">amazon</span>
        <span class="hover:text-white transition">salesforce</span>
        <span class="hover:text-white transition">shopify</span>
        <span class="hover:text-white transition">BMW</span>
        <span class="hover:text-white transition">OpenAI</span>
      </div>
    </div>
  </section>

  <!-- Modular Products Suite -->
  <section id="products" class="py-24 max-w-7xl mx-auto px-6">
    <div class="max-w-3xl mb-16">
      <span class="text-xs font-bold uppercase tracking-wider text-[#00D4FF] block mb-2">Modular Suite</span>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-white mb-4">A fully integrated suite of financial products</h2>
      <p class="text-slate-300 text-base">Reduce costs, grow revenue, and run your business more efficiently on a single unified platform.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="glass-card rounded-2xl p-6 hover:border-[#635BFF] transition group">
        <div class="w-12 h-12 rounded-xl bg-[#635BFF]/20 flex items-center justify-center text-[#00D4FF] mb-5 font-bold">💳</div>
        <h3 class="text-lg font-bold text-white mb-2 group-hover:text-[#00D4FF] transition">Payments</h3>
        <p class="text-xs text-slate-400 leading-relaxed">Accept payments and scale globally with 135+ currencies and dozens of local payment methods.</p>
      </div>

      <div class="glass-card rounded-2xl p-6 hover:border-[#635BFF] transition group">
        <div class="w-12 h-12 rounded-xl bg-[#635BFF]/20 flex items-center justify-center text-[#ff5e98] mb-5 font-bold">📑</div>
        <h3 class="text-lg font-bold text-white mb-2 group-hover:text-[#ff5e98] transition">Billing</h3>
        <p class="text-xs text-slate-400 leading-relaxed">Support recurring revenue models, minimize churn with Smart Retries, and automate revenue recognition.</p>
      </div>

      <div class="glass-card rounded-2xl p-6 hover:border-[#635BFF] transition group">
        <div class="w-12 h-12 rounded-xl bg-[#635BFF]/20 flex items-center justify-center text-amber-400 mb-5 font-bold">🌐</div>
        <h3 class="text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition">Connect</h3>
        <p class="text-xs text-slate-400 leading-relaxed">The complete toolkit for multi-sided marketplaces and software platforms to route funds worldwide.</p>
      </div>

      <div class="glass-card rounded-2xl p-6 hover:border-[#635BFF] transition group">
        <div class="w-12 h-12 rounded-xl bg-[#635BFF]/20 flex items-center justify-center text-emerald-400 mb-5 font-bold">🛡️</div>
        <h3 class="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition">Radar</h3>
        <p class="text-xs text-slate-400 leading-relaxed">Machine learning fraud prevention that detects and blocks fraudulent activity with zero user friction.</p>
      </div>
    </div>
  </section>

  <!-- Stats Grid -->
  <section class="py-20 border-t border-white/10 bg-slate-950/30">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      <div>
        <p class="text-4xl font-extrabold text-[#00D4FF] mb-2">$1+ Trillion</p>
        <p class="text-xs text-slate-400">Total payment volume processed</p>
      </div>
      <div>
        <p class="text-4xl font-extrabold text-[#635BFF] mb-2">90%</p>
        <p class="text-xs text-slate-400">Of US adults have purchased via Stripe</p>
      </div>
      <div>
        <p class="text-4xl font-extrabold text-white mb-2">195+</p>
        <p class="text-xs text-slate-400">Countries supported worldwide</p>
      </div>
      <div>
        <p class="text-4xl font-extrabold text-emerald-400 mb-2">135+</p>
        <p class="text-xs text-slate-400">Currencies and payment methods</p>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t border-white/10 py-12 text-xs text-slate-400">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
      <p>© 2026 Stripe, Inc. All rights reserved.</p>
      <div class="flex gap-6">
        <a href="#" class="hover:text-white">Privacy & Terms</a>
        <a href="#" class="hover:text-white">Contact</a>
        <a href="#" class="hover:text-white">Status</a>
      </div>
    </div>
  </footer>
</body>
</html>`;
  }

  if (presetKey === 'linear') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Linear – A better way to build products</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; background-color: #0F1015; color: #F7F8F8; }
    .glow-border {
      box-shadow: 0 0 25px -5px rgba(94, 106, 210, 0.35);
    }
  </style>
</head>
<body class="min-h-screen antialiased bg-[#0F1015] text-[#F7F8F8] selection:bg-[#5E6AD2] selection:text-white">
  <!-- Linear Header -->
  <header class="sticky top-0 z-50 backdrop-blur-xl bg-[#0F1015]/80 border-b border-white/[0.08]">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-8">
        <a href="#" class="flex items-center gap-2">
          <span class="w-6 h-6 rounded bg-[#5E6AD2] flex items-center justify-center text-xs font-bold">L</span>
          <span class="font-bold text-base tracking-tight text-white">Linear</span>
        </a>
        <nav class="hidden md:flex items-center gap-6 text-xs font-medium text-[#8A8F98]">
          <a href="#features" class="hover:text-white transition">Features</a>
          <a href="#method" class="hover:text-white transition">Method</a>
          <a href="#customers" class="hover:text-white transition">Customers</a>
          <a href="#changelog" class="hover:text-white transition">Changelog</a>
          <a href="#pricing" class="hover:text-white transition">Pricing</a>
        </nav>
      </div>

      <div class="flex items-center gap-3">
        <button class="text-xs font-medium text-[#8A8F98] hover:text-white px-3 py-1.5">
          Log in
        </button>
        <button class="text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-white text-black hover:bg-slate-200 transition">
          Sign up
        </button>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="pt-24 pb-20 px-6 text-center max-w-4xl mx-auto">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[#5E6AD2]/10 text-[#5E6AD2] border border-[#5E6AD2]/30 mb-8">
      <span>Linear 2026 Release →</span>
    </div>
    <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-white mb-6">
      Linear is a better way<br />to build products
    </h1>
    <p class="text-base sm:text-lg text-[#8A8F98] max-w-2xl mx-auto mb-10 leading-relaxed">
      Meet the new standard for modern software development. Streamline issues, sprints, and product roadmaps with unmatched speed and craftsmanship.
    </p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
      <button class="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#5E6AD2] hover:bg-[#6c79e6] text-white text-sm font-semibold transition shadow-lg shadow-[#5E6AD2]/25">
        Start using Linear
      </button>
      <button class="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#181920] border border-white/10 hover:border-white/20 text-[#8A8F98] hover:text-white text-sm font-medium transition">
        Talk to sales
      </button>
    </div>

    <!-- Issue Board Mockup -->
    <div class="mt-16 bg-[#16171E] rounded-xl border border-white/10 p-5 text-left glow-border max-w-3xl mx-auto">
      <div class="flex items-center justify-between pb-3 border-b border-white/[0.08] text-xs text-[#8A8F98]">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>LIN-4820 · Optimistic sync engine overhaul</span>
        </div>
        <span class="px-2 py-0.5 rounded bg-[#5E6AD2]/20 text-[#5E6AD2] text-[10px] font-mono">In Progress</span>
      </div>
      <div class="pt-4 flex items-center justify-between text-xs">
        <span class="text-slate-400">Assigned to Core Architecture</span>
        <span class="text-slate-500 font-mono">Sub-50ms execution</span>
      </div>
    </div>
  </section>

  <!-- Pricing -->
  <section id="pricing" class="py-20 border-t border-white/[0.08] max-w-6xl mx-auto px-6">
    <div class="text-center max-w-xl mx-auto mb-14">
      <h2 class="text-3xl font-bold text-white mb-2">Flexible plans for teams of every scale</h2>
      <p class="text-sm text-[#8A8F98]">Start free and upgrade as your product engineering team scales.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-[#16171E] border border-white/10 rounded-xl p-6">
        <span class="text-xs font-semibold uppercase text-slate-400">Free</span>
        <p class="text-3xl font-extrabold text-white mt-2 mb-2">$0</p>
        <p class="text-xs text-[#8A8F98] mb-6">Unlimited members, up to 250 active issues.</p>
        <button class="w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition">Get Started</button>
      </div>

      <div class="bg-[#16171E] border border-[#5E6AD2] rounded-xl p-6 relative">
        <span class="absolute -top-2.5 right-6 px-2 py-0.5 rounded-full bg-[#5E6AD2] text-[10px] font-bold text-white">Popular</span>
        <span class="text-xs font-semibold uppercase text-[#5E6AD2]">Standard</span>
        <p class="text-3xl font-extrabold text-white mt-2 mb-2">$8 <span class="text-xs font-normal text-slate-400">/ mo</span></p>
        <p class="text-xs text-[#8A8F98] mb-6">Unlimited issues, cycles, automated roadmaps, and custom workflows.</p>
        <button class="w-full py-2 rounded-lg bg-[#5E6AD2] hover:bg-[#6c79e6] text-white text-xs font-semibold transition">Upgrade to Standard</button>
      </div>

      <div class="bg-[#16171E] border border-white/10 rounded-xl p-6">
        <span class="text-xs font-semibold uppercase text-slate-400">Plus</span>
        <p class="text-3xl font-extrabold text-white mt-2 mb-2">$14 <span class="text-xs font-normal text-slate-400">/ mo</span></p>
        <p class="text-xs text-[#8A8F98] mb-6">Advanced security, SAML SSO, SLAs, and dedicated customer support.</p>
        <button class="w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition">Contact Sales</button>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t border-white/[0.08] py-10 text-xs text-[#8A8F98]">
    <div class="max-w-7xl mx-auto px-6 flex justify-between items-center">
      <p>© 2026 Linear Orbit, Inc.</p>
      <div class="flex gap-6">
        <a href="#" class="hover:text-white">Status</a>
        <a href="#" class="hover:text-white">Security</a>
        <a href="#" class="hover:text-white">Terms</a>
      </div>
    </div>
  </footer>
</body>
</html>`;
  }

  if (presetKey === 'airbnb') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Airbnb | Vacation rentals, cabins, beach houses & more</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #FFFFFF; color: #222222; }
  </style>
</head>
<body class="min-h-screen bg-white text-[#222222] antialiased">
  <!-- Airbnb Header -->
  <header class="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <a href="#" class="flex items-center gap-1.5 text-[#FF385C]">
        <svg class="w-8 h-8 fill-current" viewBox="0 0 32 32"><path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.479.96 3.398.118 2.18-.767 4.195-2.425 5.526-1.528 1.228-3.486 1.84-5.509 1.722-2.302-.135-4.417-1.34-5.555-3.155l-.478-.838-.478.838c-1.138 1.815-3.253 3.02-5.555 3.155-2.023.118-3.981-.494-5.509-1.722-1.658-1.331-2.543-3.346-2.425-5.526.05-.919.293-1.807.96-3.398l.145-.353c.986-2.296 5.146-11.006 7.1-14.836l.533-1.025C12.537 1.963 13.992 1 16 1z"/></svg>
        <span class="text-xl font-bold tracking-tighter">airbnb</span>
      </a>

      <!-- Middle Nav Filter -->
      <div class="hidden md:flex items-center gap-6 font-semibold text-sm">
        <a href="#stays" class="text-black border-b-2 border-black pb-1">Stays</a>
        <a href="#experiences" class="text-slate-500 hover:text-black transition">Experiences</a>
        <a href="#online" class="text-slate-500 hover:text-black transition">Online Experiences</a>
      </div>

      <!-- Right Profile -->
      <div class="flex items-center gap-3">
        <button class="text-xs font-semibold px-3 py-2 rounded-full hover:bg-slate-100 transition">
          Airbnb your home
        </button>
        <div class="flex items-center gap-2 p-1.5 pl-3 border border-slate-200 rounded-full hover:shadow-md transition">
          <span class="text-xs font-bold">☰</span>
          <span class="w-7 h-7 rounded-full bg-slate-500 text-white text-xs flex items-center justify-center">👤</span>
        </div>
      </div>
    </div>

    <!-- Floating Search Widget -->
    <div class="max-w-4xl mx-auto px-6 pb-6 pt-3">
      <div class="flex flex-col sm:flex-row items-center border border-slate-200 rounded-full shadow-lg hover:shadow-xl transition divide-y sm:divide-y-0 sm:divide-x divide-slate-100 p-2">
        <div class="px-5 py-2 w-full text-left">
          <span class="block text-[10px] font-bold uppercase text-slate-500">Where</span>
          <input type="text" placeholder="Search destinations" class="w-full text-xs font-semibold outline-none bg-transparent" />
        </div>
        <div class="px-5 py-2 w-full text-left">
          <span class="block text-[10px] font-bold uppercase text-slate-500">Check in</span>
          <span class="text-xs text-slate-400 font-semibold">Add dates</span>
        </div>
        <div class="px-5 py-2 w-full text-left">
          <span class="block text-[10px] font-bold uppercase text-slate-500">Who</span>
          <span class="text-xs text-slate-400 font-semibold">Add guests</span>
        </div>
        <div class="p-1">
          <button class="w-10 h-10 rounded-full bg-[#FF385C] hover:bg-[#e0314f] text-white flex items-center justify-center shadow-md">
            🔍
          </button>
        </div>
      </div>
    </div>
  </header>

  <!-- Categories -->
  <section class="max-w-7xl mx-auto px-6 py-6 border-b border-slate-100 flex items-center gap-8 overflow-x-auto text-xs font-semibold text-slate-500">
    <div class="text-black flex flex-col items-center gap-1 border-b-2 border-black pb-2 cursor-pointer">
      <span>🏖️</span><span>Beachfront</span>
    </div>
    <div class="flex flex-col items-center gap-1 hover:text-black cursor-pointer">
      <span>🏡</span><span>Cabins</span>
    </div>
    <div class="flex flex-col items-center gap-1 hover:text-black cursor-pointer">
      <span>⛰️</span><span>Amazing Views</span>
    </div>
    <div class="flex flex-col items-center gap-1 hover:text-black cursor-pointer">
      <span>✨</span><span>Design</span>
    </div>
    <div class="flex flex-col items-center gap-1 hover:text-black cursor-pointer">
      <span>🔥</span><span>Trending</span>
    </div>
  </section>

  <!-- Guest Favorites Grid -->
  <section class="max-w-7xl mx-auto px-6 py-10">
    <h2 class="text-2xl font-bold mb-6">Guest favorites across the globe</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="group cursor-pointer">
        <div class="aspect-square rounded-2xl bg-slate-100 overflow-hidden mb-3 relative flex items-center justify-center font-bold text-4xl text-slate-300">
          🏔️
          <span class="absolute top-3 left-3 bg-white/90 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">Guest favorite</span>
        </div>
        <div class="flex justify-between items-start text-sm">
          <p class="font-bold">Zermatt, Switzerland</p>
          <span>★ 4.98</span>
        </div>
        <p class="text-xs text-slate-500">Mountain & Matterhorn views</p>
        <p class="text-sm font-bold mt-1">$380 <span class="font-normal text-xs text-slate-500">night</span></p>
      </div>

      <div class="group cursor-pointer">
        <div class="aspect-square rounded-2xl bg-slate-100 overflow-hidden mb-3 relative flex items-center justify-center font-bold text-4xl text-slate-300">
          🌊
          <span class="absolute top-3 left-3 bg-white/90 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">Guest favorite</span>
        </div>
        <div class="flex justify-between items-start text-sm">
          <p class="font-bold">Santorini, Greece</p>
          <span>★ 4.95</span>
        </div>
        <p class="text-xs text-slate-500">Cliffside ocean plunge pool</p>
        <p class="text-sm font-bold mt-1">$450 <span class="font-normal text-xs text-slate-500">night</span></p>
      </div>

      <div class="group cursor-pointer">
        <div class="aspect-square rounded-2xl bg-slate-100 overflow-hidden mb-3 relative flex items-center justify-center font-bold text-4xl text-slate-300">
          🎋
          <span class="absolute top-3 left-3 bg-white/90 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">Guest favorite</span>
        </div>
        <div class="flex justify-between items-start text-sm">
          <p class="font-bold">Bali, Indonesia</p>
          <span>★ 4.99</span>
        </div>
        <p class="text-xs text-slate-500">Bamboo jungle immersion</p>
        <p class="text-sm font-bold mt-1">$210 <span class="font-normal text-xs text-slate-500">night</span></p>
      </div>

      <div class="group cursor-pointer">
        <div class="aspect-square rounded-2xl bg-slate-100 overflow-hidden mb-3 relative flex items-center justify-center font-bold text-4xl text-slate-300">
          🌌
          <span class="absolute top-3 left-3 bg-white/90 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">Guest favorite</span>
        </div>
        <div class="flex justify-between items-start text-sm">
          <p class="font-bold">Tromsø, Norway</p>
          <span>★ 4.97</span>
        </div>
        <p class="text-xs text-slate-500">Northern lights stargazing roof</p>
        <p class="text-sm font-bold mt-1">$320 <span class="font-normal text-xs text-slate-500">night</span></p>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t border-slate-200 py-8 text-xs text-slate-500">
    <div class="max-w-7xl mx-auto px-6 flex justify-between items-center">
      <p>© 2026 Airbnb, Inc. · Privacy · Terms · Sitemap</p>
      <div class="flex gap-4">
        <span>🌐 English (US)</span>
        <span>$ USD</span>
      </div>
    </div>
  </footer>
</body>
</html>`;
  }

  if (presetKey === 'vercel') {
    return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vercel: Build and deploy the best Web experiences</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Geist', sans-serif; background-color: #000000; color: #EDEDED; }
    .mono { font-family: 'Geist Mono', monospace; }
    .geist-border { border-color: rgba(255, 255, 255, 0.12); }
  </style>
</head>
<body class="min-h-screen bg-black text-[#EDEDED] antialiased selection:bg-white selection:text-black">
  <!-- Vercel Header -->
  <header class="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b geist-border">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-8">
        <a href="#" class="flex items-center gap-2">
          <svg height="22" viewBox="0 0 115 100" fill="white"><path d="M57.5 0L115 100H0L57.5 0Z"></path></svg>
          <span class="font-bold text-lg tracking-tight text-white">Vercel</span>
        </a>
        <nav class="hidden md:flex items-center gap-6 text-sm text-[#888888] font-medium">
          <a href="#products" class="hover:text-white transition">Products</a>
          <a href="#solutions" class="hover:text-white transition">Solutions</a>
          <a href="#resources" class="hover:text-white transition">Resources</a>
          <a href="#enterprise" class="hover:text-white transition">Enterprise</a>
          <a href="#pricing" class="hover:text-white transition">Pricing</a>
        </nav>
      </div>

      <div class="flex items-center gap-3">
        <button class="text-xs font-medium text-[#888888] hover:text-white px-3 py-1.5 transition">
          Log In
        </button>
        <button class="text-xs font-semibold px-4 py-2 rounded-lg bg-white text-black hover:bg-slate-200 transition">
          Sign Up
        </button>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="pt-24 pb-20 px-6 text-center max-w-4xl mx-auto">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs text-[#888888] border geist-border bg-white/[0.04] mb-8">
      <span>What is Next.js 15? Read announcement →</span>
    </div>
    <h1 class="text-5xl sm:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.08]">
      Your complete platform<br />for the web.
    </h1>
    <p class="text-lg text-[#888888] max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
      Vercel provides the developer tools and cloud infrastructure to build, scale, and secure a faster, more personalized web.
    </p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
      <button class="w-full sm:w-auto px-6 py-3 rounded-lg bg-white hover:bg-slate-200 text-black font-semibold text-sm transition">
        Start Deploying
      </button>
      <button class="w-full sm:w-auto px-6 py-3 rounded-lg bg-black border geist-border text-[#EDEDED] hover:bg-white/[0.05] font-medium text-sm transition">
        Get a Demo
      </button>
    </div>

    <!-- Terminal Mockup -->
    <div class="mt-16 bg-[#0A0A0A] rounded-xl border geist-border p-5 text-left max-w-2xl mx-auto mono text-xs">
      <div class="flex items-center justify-between pb-3 border-b geist-border text-[#888888]">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
          <span class="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
          <span class="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
        </div>
        <span>bash — vercel deploy --prod</span>
      </div>
      <div class="pt-4 space-y-1.5 text-slate-300">
        <p><span class="text-emerald-400">✓</span> Compiled client and server in 420ms</p>
        <p><span class="text-emerald-400">✓</span> Edge Network propagated globally to 340+ points</p>
        <p><span class="text-[#0070F3]">●</span> Production: <span class="underline text-white">https://acme-store.vercel.app</span></p>
      </div>
    </div>
  </section>

  <!-- Features Grid -->
  <section id="products" class="py-20 max-w-6xl mx-auto px-6 border-t geist-border">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="p-6 rounded-2xl bg-[#0A0A0A] border geist-border">
        <div class="text-2xl mb-4">▲</div>
        <h3 class="text-lg font-bold text-white mb-2">Edge Network</h3>
        <p class="text-xs text-[#888888] leading-relaxed">Global CDN and compute network running within milliseconds of your users worldwide.</p>
      </div>
      <div class="p-6 rounded-2xl bg-[#0A0A0A] border geist-border">
        <div class="text-2xl mb-4">⚡</div>
        <h3 class="text-lg font-bold text-white mb-2">Preview Deployments</h3>
        <p class="text-xs text-[#888888] leading-relaxed">Every git push gets an isolated staging URL for continuous integration and team reviews.</p>
      </div>
      <div class="p-6 rounded-2xl bg-[#0A0A0A] border geist-border">
        <div class="text-2xl mb-4">🔒</div>
        <h3 class="text-lg font-bold text-white mb-2">Enterprise Security</h3>
        <p class="text-xs text-[#888888] leading-relaxed">Built-in DDoS mitigation, automated TLS certificates, and edge firewall rules.</p>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t geist-border py-12 text-xs text-[#888888]">
    <div class="max-w-7xl mx-auto px-6 flex justify-between items-center">
      <p>© 2026 Vercel Inc.</p>
      <div class="flex gap-6">
        <a href="#" class="hover:text-white">Status</a>
        <a href="#" class="hover:text-white">Privacy</a>
        <a href="#" class="hover:text-white">Terms</a>
      </div>
    </div>
  </footer>
</body>
</html>`;
  }

  // Generic fallback
  return '';
}
