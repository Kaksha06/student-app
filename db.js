import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Dev@1234",
  database: "student_demo"
});

export default db;