import { mount, tick } from 'svelte';
import 'preline';
import './app.css';
import App from './App.svelte';

const app = mount(App, {
	target: document.getElementById('app')
});

tick().then(() => {
	window.HSStaticMethods?.autoInit();
});

export default app;