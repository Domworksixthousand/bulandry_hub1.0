<script>
  import { link } from 'svelte-spa-router';
</script>

<header class="sticky top-0 flex flex-wrap w-full py-3 border-b border-navbar-line bg-[#faf8f3] border border-b-[#D9CEBD] z-100">
  <nav class="w-full mx-auto px-4 lg:grid lg:grid-cols-3 lg:items-center">

    <!-- COL 1: BRAND + MOBILE TOGGLE -->
    <div class="flex items-center justify-between">
      <a class="flex items-center" use:link href="/" aria-label="Brand">
        <svg xmlns="http://www.w3.org/2000/svg" width="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-fish preview-icon bg-[#06132b] text-white h-fit p-2 me-3 rounded-[10px]"><path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/><path d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"/><path d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"/></svg>
        <div class="w-full">
          <h1 class="font-heading text-[19px] font-bold text-foreground-950 md:text-[21px] fraunces">Bulan&nbsp;Dry&nbsp;Hub</h1>
          <p class="plus-jakarta">Sun-dried & sealed</p>
        </div>
      </a>

      <div class="lg:hidden">
        <button type="button" class="hs-collapse-toggle relative size-9 flex justify-center items-center gap-x-2 rounded-lg bg-layer border border-layer-line text-layer-foreground shadow-2xs hover:bg-layer-hover focus:outline-hidden focus:bg-layer-focus disabled:opacity-50 disabled:pointer-events-none" id="hs-navbar-example-collapse" aria-expanded="false" aria-controls="hs-navbar-example" aria-label="Toggle navigation" data-hs-collapse="#hs-navbar-example">
          <svg class="hs-collapse-open:hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
          <svg class="hs-collapse-open:block hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          <span class="sr-only">Toggle navigation</span>
        </button>
      </div>
    </div>

    <!-- COL 2 + 3: LINKS (center) + BUTTONS (right). One collapse container only. -->
    <div id="hs-navbar-example" class="hidden hs-collapse overflow-hidden transition-all duration-300 basis-full grow lg:block lg:col-span-2 lg:grid lg:grid-cols-2 lg:items-center" aria-labelledby="hs-navbar-example-collapse" role="region">

      <!-- Links: centered on desktop -->
      <div class="flex flex-col gap-5 mt-5 lg:mt-0 lg:flex-row lg:items-center lg:justify-center">
        <a use:link class="cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors bg-background-200 text-foreground-950" href="/">Home</a>
        <a class="cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors text-foreground-700 hover:bg-background-100 hover:text-foreground-950" href="#">Products</a>
        <a class="cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors text-foreground-700 hover:bg-background-100 hover:text-foreground-950" href="#">About Us</a>
        <a class="cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors text-foreground-700 hover:bg-background-100 hover:text-foreground-950" href="#">Contact Us</a>
      </div>

      <!-- Buttons: right side on desktop -->
      <div class="flex flex-col gap-2 mt-5 lg:mt-0 lg:flex-row lg:items-center lg:justify-end">
        <a use:link class="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D9CEBD] px-3.5 text-[12.5px] font-medium text-foreground-900 transition-colors hover:border-foreground-900 hover:bg-background-100" href="/login">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user preview-icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          Sign in
        </a>
        <a href="#" class="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D9CEBD] px-3.5 text-[12.5px] font-medium text-foreground-900 transition-colors hover:border-foreground-900 hover:bg-background-100">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clipboard-pen-line preview-icon"><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5"/><path d="M16 4h2a2 2 0 0 1 1.73 1"/><path d="M8 18h1"/><path d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></svg>
          Sign Up
        </a>
      </div>

    </div>
  </nav>
</header>