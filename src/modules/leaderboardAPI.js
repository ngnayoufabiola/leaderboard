export default class LeaderboardAPI {
  constructor() {
    this.baseUrl = 'https://leader-board-api-kappa.vercel.app/leaderboard';
  }

  async getScores() {
    const response = await fetch(this.baseUrl);

    const data = await response.json();

    // convert API format to your app format
    return data.result.map((player) => ({
      name: player.user,
      score: Number(player.score),
    }));
  }

  async addScore(name, score) {
    await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        user: name,
        score,
      }),
    });
  }
}