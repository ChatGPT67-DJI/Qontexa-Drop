// Gibt einen anonymen Raumnamen zurück, abgeleitet von der öffentlichen IP.
// Geräte im selben WLAN haben dieselbe öffentliche IP -> derselbe Raum -> "in der Nähe".
const crypto = require('crypto');

exports.handler = async (event) => {
  const ip = event.headers['x-nf-client-connection-ip']
    || (event.headers['x-forwarded-for'] || '').split(',')[0].trim()
    || 'unknown';
  const salt = process.env.ROOM_SALT || 'qontexa-drop';
  const room = crypto.createHash('sha256').update(ip + salt).digest('hex').slice(0, 20);
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    body: JSON.stringify({ room })
  };
};
