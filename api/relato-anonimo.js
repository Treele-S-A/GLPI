module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }

  let target;
  try {
    target = new URL(process.env.QUALITY_ANON_FORM_URL);
  } catch {
    return res.status(503).send('Canal da Qualidade temporariamente indisponível.');
  }

  if (target.origin !== 'https://treele.us5.glpi-network.cloud' ||
      target.pathname !== '/Form/Render/9' || !target.searchParams.get('token') ||
      target.username || target.password) {
    return res.status(503).send('Canal da Qualidade temporariamente indisponível.');
  }

  res.setHeader('Location', target.href);
  return res.status(302).end();
};
