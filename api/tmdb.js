export default async function handler(req, res) {
  const qs = new URLSearchParams(req.query);
  qs.set('api_key', process.env.TMDB_API_KEY);
  const r = await fetch(`https://api.themoviedb.org/3/discover/movie?${qs}`);
  const data = await r.json();
  res.status(r.status).json(data);
}
