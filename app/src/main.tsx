import { render } from 'preact';
import './styles/base.css';
import './styles/cards.css';
import './styles/atlas.css';
import { App } from './App';
import { interceptLinks } from './router';

interceptLinks();
const root = document.getElementById('app')!;
root.textContent = ''; // the pre-rendered heading has done its work
render(<App />, root);
