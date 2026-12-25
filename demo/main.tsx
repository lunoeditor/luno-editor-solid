import { render } from '@solidjs/web';
import 'luno-editor/style.css';
import 'luno-editor-theme/all.css';
import { App } from './App';
import logo from '../assets/logo.svg';
import './demo.css';

document.querySelector<HTMLLinkElement>('link[rel="icon"]')!.href = logo;

render(() => <App />, document.getElementById('root')!);
