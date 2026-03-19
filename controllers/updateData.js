import db from "../db.js";

const updateForm = async (req, res) => {
  const { id, fname, lname, gender, email, contact, city } = req.body;
  const query = `
UPDATE student 
SET first_name='${fname}',
    last_name='${lname}',
    gender='${gender}',
    email='${email}',
    contact='${contact}',
    city='${city}'
WHERE id=${id}
`;

  db.query(query, (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Database Error");
    }

    res.redirect("/");
  });
};

export default updateForm;
