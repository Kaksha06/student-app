import db from "../db.js";

const insertData = (req, res) => {
  const { fname, lname, gender, email, contact, city } = req.body;
  const query = `insert into student (first_name,last_name,gender,email,contact,city) values ('${fname}','${lname}','${gender}','${email}','${contact}','${city}')`;
  console.log(fname);
  

//   db.query(query, (err, res) => {
//     if (err) {
//       console.log(err);
//       return res.send("Database Error");
//     }
//     res.redirect("/")
//     // res.send("student data inserted successfully");
//   });
db.query(query, (err, result) => {
  if (err) {
    console.log(err);
    return res.send("Database Error");
  }

  res.redirect("/");
});
};
export default insertData;