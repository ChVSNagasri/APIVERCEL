let users = require('../data/users');

export default function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json(users);
  }

  if (req.method === 'POST') {
    const newUser = req.body;

    const newEntry = {
      id: users.length + 1,
      ...newUser
    };

    users.push(newEntry);
    return res.status(201).json(newEntry);
  }

  return res.status(405).json({ message: "Method not allowed" });
}