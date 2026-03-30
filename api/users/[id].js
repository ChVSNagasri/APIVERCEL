let users = require('../../data/users');

export default function handler(req, res) {
  const { id } = req.query;
  const userId = parseInt(id);

  if (req.method === 'GET') {
    const user = users.find(u => u.id === userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  }

  if (req.method === 'DELETE') {
    users = users.filter(u => u.id !== userId);
    return res.status(200).json({ message: "User deleted" });
  }

  return res.status(405).json({ message: "Method not allowed" });
}