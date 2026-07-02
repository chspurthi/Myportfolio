// Lightweight auth for admin-only actions (create/update/delete).
// The site owner sets ADMIN_API_KEY in .env, then sends it as a header:
//   x-admin-key: <the key>
// This is enough for a solo-owner portfolio; swap for JWT/OAuth if you
// ever add multiple users.
module.exports = function requireAdmin(req, res, next) {
  const key = req.header('x-admin-key');

  if (!process.env.ADMIN_API_KEY) {
    return res.status(500).json({ error: 'Server misconfigured: ADMIN_API_KEY not set' });
  }

  if (!key || key !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
};
