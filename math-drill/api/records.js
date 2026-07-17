// GET /api/records?name=妮妮（可选） — 获取所有打卡记录
import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const { name } = req.query;
    const pattern = name ? `record:${name}:*` : 'record:*';
    const keys = await kv.keys(pattern);

    const records = [];
    for (const key of keys) {
      const raw = await kv.get(key);
      if (raw) {
        const record = typeof raw === 'string' ? JSON.parse(raw) : raw;
        records.push(record);
      }
    }

    // 按日期倒序
    records.sort((a, b) => (b.practice_date || '').localeCompare(a.practice_date || ''));

    return res.status(200).json({ records });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
