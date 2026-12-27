// Perantara ke API AYT agar browser tidak terhalang CORS. Dokumentasi: https://api.ayt.co/v1/
module.exports = async (req, res) => {
  const p = String(req.query.p || "").trim();
  if (!p || p.length > 60) return res.status(400).json({ error: "referensi tidak valid" });
  try {
    const r = await fetch("https://api.ayt.co/v1/passage.php?passage=" + encodeURIComponent(p) + "&source=studiogod.vercel.app");
    res.setHeader("content-type", "application/json; charset=utf-8");
    res.status(r.status).send(await r.text());
  } catch {
    res.status(502).json({ error: "API AYT tidak bisa dihubungi" });
  }
};
