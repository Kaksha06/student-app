import { de } from "@faker-js/faker";
import db from "../db.js";

const displayData =
 (req, res) => {
  const limit = 100;
  const page = parseInt(req.query.page || 1);
  const col = req.query.col || "id"
  const order = req.query.order || "ASC"
  const offset = (page - 1) * limit;
  const searchValue = req.query.search||""
  const where = searchValue ? `where first_name like '${searchValue}%' OR last_name like '${searchValue}%' OR gender like '${searchValue}%' OR email like '${searchValue}%' OR contact like '${searchValue}%' OR city like '${searchValue}%'` : "";

  db.query(`Select count(*) as total from student ${where}`, (err, countResult) => {
    const totalRows = countResult[0].total;
    const totalPages = Math.ceil(totalRows / limit);
    

    db.query(
      `Select * from student ${where} order by ${col} ${order} limit ? offset ?`,
      [limit, offset],
      (err, rows) => {
        console.log(rows[0]);
        
        res.render("index", {
          student: rows,
          currentPage: page,
          totalPages: totalPages,
          totalRows: totalRows,
          col:col,
          order:order,
          searchValue:searchValue
        });
      },
    );
    
  });
};

export default displayData