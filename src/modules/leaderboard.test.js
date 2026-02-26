import LeaderboardAPI from './leaderboardAPI.js';
// test for correct url
test('basicurl is set correctly', () => {
  const api = new LeaderboardAPI();
  expect(api.baseUrl).toBe('https://leader-board-api-kappa.vercel.app/leaderboard');
});
// test fetch is called
test('getScores calls fetch', async () => {
  // Arrange
  global.fetch = jest.fn(() => Promise.resolve({
    json: () => Promise.resolve({ result: [] }),
  }));

  const api = new LeaderboardAPI();

  // Act
  await api.getScores();

  // Assert
  expect(fetch).toHaveBeenCalled();
});
// test correct data conversion
test('getScores returns correctly formatted data', async () => {
  global.fetch = jest.fn(() => Promise.resolve({
    json: () => Promise.resolve({
      result: [
        { user: 'Alice', score: '100' },
      ],
    }),
  }));

  const api = new LeaderboardAPI();

  const result = await api.getScores();

  expect(result).toEqual([
    { name: 'Alice', score: 100 },
  ]);
});
// test multiple playera
test('getScores handles multiple players', async () => {
  global.fetch = jest.fn(() => Promise.resolve({
    json: () => Promise.resolve({
      result: [
        { user: 'Alice', score: '100' },
        { user: 'Bob', score: '200' },
      ],
    }),
  }));

  const api = new LeaderboardAPI();

  const result = await api.getScores();

  expect(result.length).toBe(2);
  expect(result[1]).toEqual({
    name: 'Bob',
    score: 200,
  });
});
// test empty result
test('getScores returns empty array if no scores', async () => {
  global.fetch = jest.fn(() => Promise.resolve({
    json: () => Promise.resolve({ result: [] }),
  }));

  const api = new LeaderboardAPI();

  const result = await api.getScores();

  expect(result).toEqual([]);
});
// test fetch error handling
test('getScores throws error if fetch fails', async () => {
  global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));

  const api = new LeaderboardAPI();

  await expect(api.getScores())
    .rejects
    .toEqual(new Error('Network error'));
});

test('addScore calls fetch with two arguments', async () => {
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();
  await api.addScore('Eve', 500);

  expect(fetch.mock.calls[0].length).toBe(2);
});
// test score is converted to number
test('getScores converts score to number', async () => {
  global.fetch = jest.fn(() => Promise.resolve({
    json: () => Promise.resolve({
      result: [{ user: 'Alice', score: '500' }],
    }),
  }));

  const api = new LeaderboardAPI();

  const result = await api.getScores();

  expect(typeof result[0].score).toBe('number');
});
// test addScore calls fetch with correct payload
test('addScore calls fetch', async () => {
  // Arrange
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();

  // Act
  await api.addScore('Alice', 100);

  // Assert
  expect(fetch).toHaveBeenCalled();
});
// test addscore use correct URL
test('addScore uses correct URL', async () => {
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();

  await api.addScore('Alice', 100);

  expect(fetch).toHaveBeenCalledWith(
    api.baseUrl,
    expect.any(Object),
  );
});
// test if the post method is used
test('addScore uses POST method', async () => {
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();

  await api.addScore('Alice', 100);

  const options = fetch.mock.calls[0][1];

  expect(options.method).toBe('POST');
});
// test if correct headers
test('addScore sends correct headers', async () => {
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();

  await api.addScore('Alice', 100);

  const options = fetch.mock.calls[0][1];

  expect(options.headers).toEqual({
    'Content-Type': 'application/json',
  });
});
// test if correct body
test('addScore sends correct body', async () => {
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();

  await api.addScore('Alice', 100);

  const options = fetch.mock.calls[0][1];

  const body = JSON.parse(options.body);

  expect(body).toEqual({
    user: 'Alice',
    score: 100,
  });
});
// test fetch called once
test('addScore calls fetch once', async () => {
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();

  await api.addScore('Alice', 100);

  expect(fetch).toHaveBeenCalledTimes(1);
});
// test fetch error handling
test('addScore throws error if fetch fails', async () => {
  global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));

  const api = new LeaderboardAPI();

  await expect(api.addScore('Alice', 100))
    .rejects
    .toEqual(new Error('Network error'));
});
// post body contain correct use
test('POST body contains correct user', async () => {
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();

  await api.addScore('Bob', 200);

  const body = JSON.parse(fetch.mock.calls[0][1].body);

  expect(body.user).toBe('Bob');
});
// post body contain correct score
test('POST body contains correct score', async () => {
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();

  await api.addScore('Bob', 200);

  const body = JSON.parse(fetch.mock.calls[0][1].body);

  expect(body.score).toBe(200);
});

test('addScore sends correct value types', async () => {
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();
  await api.addScore('David', 400);

  const body = JSON.parse(fetch.mock.calls[0][1].body);

  expect(typeof body.user).toBe('string');
  expect(typeof body.score).toBe('number');
});

test('addScore sends body as stringified JSON', async () => {
  global.fetch = jest.fn(() => Promise.resolve({}));

  const api = new LeaderboardAPI();
  await api.addScore('Bob', 200);

  const options = fetch.mock.calls[0][1];

  expect(typeof options.body).toBe('string');
});

test('POST request fails correctly', async () => {
  global.fetch = jest.fn(() => Promise.reject(new Error('POST failed')));

  const api = new LeaderboardAPI();

  await expect(api.addScore('Alice', 100))
    .rejects
    .toEqual(new Error('POST failed'));
});