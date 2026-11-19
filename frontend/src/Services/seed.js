// Bundled snapshot so the demo still answers when the API host is asleep or
// its database is offline. Scores are 1-10; rent is monthly INR for a 2BHK.
export const seedNeighborhoods = [
  { name: 'Indiranagar', safety: 8, walkability: 9, schools: 7, nightlife: 9, rent: 32000 },
  { name: 'Koramangala', safety: 8, walkability: 8, schools: 8, nightlife: 9, rent: 30000 },
  { name: 'HSR Layout', safety: 9, walkability: 8, schools: 9, nightlife: 7, rent: 26000 },
  { name: 'Jayanagar', safety: 9, walkability: 8, schools: 8, nightlife: 5, rent: 24000 },
  { name: 'Whitefield', safety: 8, walkability: 6, schools: 8, nightlife: 5, rent: 20000 },
  { name: 'Marathahalli', safety: 7, walkability: 6, schools: 6, nightlife: 5, rent: 19000 },
  { name: 'Hebbal', safety: 7, walkability: 6, schools: 7, nightlife: 4, rent: 18000 },
  { name: 'Rajajinagar', safety: 8, walkability: 7, schools: 7, nightlife: 5, rent: 17000 },
  { name: 'Electronic City', safety: 7, walkability: 5, schools: 6, nightlife: 3, rent: 15000 },
  { name: 'Yelahanka', safety: 8, walkability: 5, schools: 7, nightlife: 3, rent: 14000 },
];

// Same scoring the Express API uses, so results are identical either way.
export const matchLocally = (user) => {
  let bestMatch = null;
  let highestScore = -Infinity;

  seedNeighborhoods.forEach((nb) => {
    const score =
      100 -
      (Math.abs(nb.safety - user.safety) * 2 +
        Math.abs(nb.walkability - user.walkability) * 1.5 +
        Math.abs(nb.schools - user.schools) * 1.5 +
        Math.abs(nb.nightlife - user.nightlife) * 1.2 +
        Math.abs(nb.rent - user.budget) / 1000);

    if (score > highestScore) {
      highestScore = score;
      bestMatch = nb;
    }
  });

  return { match: bestMatch, score: highestScore.toFixed(1), source: 'bundled' };
};
