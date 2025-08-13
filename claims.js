let claims = [];
export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(claims);
  } else if (req.method === 'POST') {
    const newClaim = req.body;
    claims.push(newClaim);
    res.status(201).json(newClaim);
  }
}
