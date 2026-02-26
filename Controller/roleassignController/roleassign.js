const connection = require('../../Model/dbconnect');

const getroleassignByuser = (req, res) => {
  const userid = req.params.userid;
  const sql = 'SELECT * FROM role_assign WHERE userid = ?';
  connection.query(sql, [userid], function (error, result) {
    if (error) {
      console.log("Error", error.sqlMessage);
      res.status(500).json({ message: "DB Error" });
    } else {
      res.send(result);
    }
  });
};

const assignRolesTouser = (req, res) => {
  const { userid, roleids } = req.body;

  if (!userid || !Array.isArray(roleids)) {
    return res.status(400).json({ message: "Invalid input" });
  }

  connection.query("DELETE FROM role_assign WHERE userid = ?", [userid], (err) => {
    if (err) {
      console.log("Delete Error:", err);
      return res.status(500).json({ message: "Delete failed" });
    }

    if (roleids.length === 0) {
      return res.json({ message: "Roles cleared successfully" });
    }
    const values = roleids.map(r => [userid, r]);
    connection.query("INSERT INTO role_assign (userid, roleid) VALUES ?", [values], (err2) => {
      if (err2) {
        console.log("Insert Error:", err2);
        return res.status(500).json({ message: "Insert failed" });
      }
      res.json({ message: "Roles assigned successfully" });
    });
  });
};


const deleteroleassign = (req, res) => {
  const userid = req.params.userid;
  const sql = 'DELETE FROM role_assign WHERE userid = ?';
  connection.query(sql, [userid], function (error, result) {
    if (error) {
      console.log("Error....", error.sqlMessage);
      res.status(500).json({ message: "Delete failed" });
    } else {
      res.send(result);
    }
  });
};


module.exports = { getroleassignByuser, assignRolesTouser, deleteroleassign };
