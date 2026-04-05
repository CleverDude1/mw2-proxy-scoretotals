async function fetchClanXP(clanTag){
  try {
    const TOKEN = '98f8e56b-0582-4465-91a1-1c47d7ce40f6'; // replace with valid token if expired
    const formData = new URLSearchParams();
    formData.append('clan', clanTag);

    const res = await fetch('https://martiangames.com/api/scoretotals', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Bearer ${TOKEN}`
      },
      body: formData
    });

    if(!res.ok) throw new Error('Failed to fetch score totals');

    const data = await res.json();
    return data.experience || 0; // XP/Honor
  } catch(err){
    console.error('Error fetching clan XP:', err);
    return 0;
  }
}
