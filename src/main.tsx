import { createRoot } from 'react-dom/client';

import App from './App';
import { SEASON } from './config/season';

import './index.css';

document.documentElement.dataset.season = SEASON;

createRoot(document.getElementById('root')!).render(<App />);
