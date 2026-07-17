// POST /api/save — 保存今日做题结果
import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { student_name, correct, total, time_sec, mistakes } = req.body || {};
    if (!student_name || correct === undefined) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const date = new Date().toISOString().split('T')[0];
    const key = `record:${student_name}:${date}`;

    const record = {
      student_name,
      practice_date: date,
      correct,
      total: total || 50,
      time_sec: time_sec || 0,
      mistakes: mistakes || [],
      created_at: new Date().toISOString(),
    };

    await kv.set(key, JSON.stringify(record));
    return res.status(200).json({ success: true, key });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
