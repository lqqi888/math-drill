// GET /api/check?name=妮妮 — 检查今日是否已打卡
import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ error: 'Missing name' });

    const date = new Date().toISOString().split('T')[0];
    const key = `record:${name}:${date}`;
    const raw = await kv.get(key);

    if (raw) {
      return res.status(200).json({ done: true, record: typeof raw === 'string' ? JSON.parse(raw) : raw });
    }
    return res.status(200).json({ done: false });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
