export default async function handler(req, res) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'No token' });
  const r = await fetch('https://api.minepi.com/v2/me', { headers: { Authorization: `Bearer ${token}` } });
  if (!r.ok) return res.status(401).json({ error: 'Invalid token' });
  const user = await r.json();
  res.json({ uid: user.uid, username: user.username });
}
