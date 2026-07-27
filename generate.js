import { randomInt } from 'crypto';

export default function handler(req, res) {
  // Generate a cryptographically secure 4-digit PIN (0000–9999)
  const pin = randomInt(0, 10000).toString().padStart(4, '0');

  res.status(200).json({
    success: true,
    pin: pin
  });
}
