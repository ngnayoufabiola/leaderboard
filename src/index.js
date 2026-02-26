import './style.css';
import Leaderboard from './modules/leaderboard.js';

document.addEventListener('DOMContentLoaded', () => {
  // create instance for side-effects; no need to keep reference
  /* eslint-disable-next-line no-new */
  new Leaderboard('root');
});
