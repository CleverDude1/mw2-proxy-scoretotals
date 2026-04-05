const API_URL = 'https://martiangames.com/api/scoretotals';
const API_TOKEN = '98f8e56b-0582-4465-91a1-1c47d7ce40f6'; // Bearer token

/**
 * Fetch score totals for a specific clan
 * @param {string} clanTag - Clan tag to query
 */
async function fetchClanScores(clanTag) {
  try {
    // Body needs to be form-encoded
    const bodyData = new URLSearchParams({ clan: clanTag });

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: bodyData.toString()
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Clan Score Totals:', data);

    // You can now extract whatever you need, e.g.:
    const xp = data.experience || 0;
    const kills = data.kills || 0;
    const gold = data.gold || 0;

    return {
      xp,
      kills,
      gold,
      raw: data
    };
  } catch (err) {
    console.error('Error fetching clan scores:', err);
    return null;
  }
}

// Example usage:
fetchClanScores('SVAT').then(clanData => {
  if (clanData) {
    console.log(`Clan XP: ${clanData.xp}, Kills: ${clanData.kills}, Gold: ${clanData.gold}`);
  }
});
