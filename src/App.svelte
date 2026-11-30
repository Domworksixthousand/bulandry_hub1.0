<script>
  import Router from 'svelte-spa-router';
  import Header from './lib/header.svelte';
  import Footer from './lib/footer.svelte';
  import LoginForm from './lib/loginform.svelte';
  import Home from './lib/Home.svelte';

  const routes = {
    '/': Home,
    '/login': LoginForm
  };
</script>

<Header />
<Router {routes} />
<Footer />