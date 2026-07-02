const db = require("../config/db");

const login = (req, res) => {
  const { email, password } = req.body;

  const sql = `
    SELECT id, name, email, role
    FROM users
    WHERE email = ? AND password = ?
  `;

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }

    if (result.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    res.json({
      success: true,
      user: result[0],
    });
  });
};

module.exports = { login };