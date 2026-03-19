import express from "express";
import displayData from "./controllers/showData.js";
import insertData from "./controllers/datainsert.js";
import updateForm from "./controllers/updateData.js";
const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));
app.get("/", displayData);

app.get("/insertPage", (req, res) => {
  res.render("insert");
});

app.post("/add", insertData);
app.get("/updateForm", (req, res) => {
  const id = req.query.id;
  const first_name = req.query.first_name;
  const last_name = req.query.last_name;
  const gender = req.query.gender;
  const email = req.query.email;
  const contact = req.query.contact;
  const city = req.query.city;

  console.log(id, first_name, last_name, gender, email, contact, city);
  res.render("update", {
    id,
    first_name,
    last_name,
    gender,
    email,
    contact,
    city,
  });
});

app.post("/update", updateForm);
app.listen(3000, () => {
  console.log("Express server running at http://localhost:3000/");
});
