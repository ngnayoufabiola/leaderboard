export default class Leaderboard {
  constructor(rootId) {
    this.root = document.getElementById(rootId);
    if (!this.root) throw new Error(`No element with id "${rootId}"`);

    this.players = [];

    this.buildDOM();
    this.attachEvents();

    // Initial load
    this.loadScores();

    // Optional: auto-refresh every 10 seconds
    this.refreshInterval = setInterval(() => this.loadScores(), 10000);
  }

  buildDOM() {
    // Clear root
    this.root.innerHTML = '';

    // Title
    const title = document.createElement('h2');
    title.textContent = 'Leaderboard';
    title.classList.add('title');

    // Container for two columns
    const container = document.createElement('div');
    container.classList.add('leaderboard-container');

    // Left column: recent scores
    const scoresCol = document.createElement('div');
    scoresCol.classList.add('scores-column');

    const scoresHeader = document.createElement('h3');
    scoresHeader.textContent = 'Recent scores';

    // Refresh button
    this.refreshBtn = document.createElement('button');
    this.refreshBtn.textContent = 'Refresh';
    scoresHeader.appendChild(this.refreshBtn);

    this.list = document.createElement('ul');
    this.list.classList.add('leaderboard-list');
    this.list.id = 'scoreList';

    scoresCol.append(scoresHeader, this.list);

    // Right column: add score form
    const formCol = document.createElement('div');
    formCol.classList.add('form-column');

    const formTitle = document.createElement('h3');
    formTitle.textContent = 'Add your score';

    this.nameInput = document.createElement('input');
    this.nameInput.placeholder = 'Your name';
    this.nameInput.id = 'nameInput';

    this.scoreInput = document.createElement('input');
    this.scoreInput.placeholder = 'Your score';
    this.scoreInput.type = 'number';
    this.scoreInput.id = 'scoreInput';

    this.submitBtn = document.createElement('button');
    this.submitBtn.textContent = 'Submit';
    this.submitBtn.id = 'submitBtn';

    this.message = document.createElement('p');
    this.message.classList.add('message');
    this.message.id = 'message';

    formCol.append(formTitle, this.nameInput, this.scoreInput, this.submitBtn, this.message);

    // Add columns to container
    container.append(scoresCol, formCol);

    // Add everything to root
    this.root.append(title, container);
  }

  attachEvents() {
    this.submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.addScore();
    });

    this.refreshBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.loadScores();
    });
  }

  async loadScores() {
    try {
      const res = await fetch('https://leader-board-api-kappa.vercel.app/leaderboard');
      if (!res.ok) throw new Error('Failed to fetch leaderboard');

      const data = await res.json();

      // Map API response properly
      this.players = (data.data || []).map((p) => ({
        user: p.user || p.name || 'Unknown',
        score: p.score,
      }));

      // Sort descending
      this.players.sort((a, b) => b.score - a.score);

      this.displayScores();
      this.message.textContent = '';
      this.message.classList.remove('success');
    } catch (err) {
      this.message.textContent = '❌ Failed to load leaderboard.';
      this.message.classList.remove('success');
    }
  }

  async addScore() {
    const name = this.nameInput.value.trim();
    const score = Number(this.scoreInput.value);

    if (!name || Number.isNaN(score)) return;

    this.submitBtn.disabled = true;

    try {
      // …inside Leaderboard.addScore()
      const payload = { name, score }; // ← use the correct key

      const res = await fetch('https://leader-board-api-kappa.vercel.app/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`submit failed (${res.status}): ${errText}`);
      }
      // Refresh after submit
      await this.loadScores();

      this.message.textContent = `✅ ${name} added with score ${score}`;
      this.message.classList.add('success');

      this.nameInput.value = '';
      this.scoreInput.value = '';
    } catch (err) {
      this.message.textContent = '❌ Failed to submit score.';
      this.message.classList.remove('success');
    } finally {
      this.submitBtn.disabled = false;
    }
  }

  displayScores() {
    this.list.innerHTML = '';
    this.players.forEach((player, i) => {
      const li = document.createElement('li');
      li.textContent = `${player.user} : ${player.score}`;
      li.style.padding = '8px 12px';
      li.style.backgroundColor = i % 2 === 0 ? '#f5f5f5' : '#fff';
      this.list.appendChild(li);
    });
  }

  destroy() {
    clearInterval(this.refreshInterval);
  }
}