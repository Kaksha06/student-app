import db from "../db.js";

const displayData = (req, res) => {
  const limit = 100;
  const page = parseInt(req.query.page || 1);
  const col = req.query.col || "id";
  const order = req.query.order || "ASC";
  const offset = (page - 1) * limit;
  const searchValue = req.query.search || "";

  let Chararray = ["$", "^", "%", "*", "[", "]"];
  let users = {
    firstname: [],
    lastname: [],
    gender: [],
    email: [],
    contact: [],
    city: [],
  };
  let start = 0;
  for (let i = 0; i <= searchValue.length; i++) {
    if (Chararray.includes(searchValue[i]) || i === searchValue.length) {
      let str = searchValue.slice(start, i);
      if (str) {
        const prefix = str[0];
        const value = str.slice(1);
        if (prefix === "$") users.firstname.push(value);
        if (prefix === "^") users.lastname.push(value);
        if (prefix === "%") users.gender.push(value);
        if (prefix === "*") users.email.push(value);
        if (prefix === "[") users.contact.push(value);
        if (prefix === "]") users.city.push(value);
      }
      start = i;
    }
  }
  console.log(users);


// const searchQuery = `where firstname like ?`;
//   db.query(
//     `Select count(*) as total from student where first_name like "${searchValue}" `,
//     (err, countResult) => {
//       console.log(countResult);
      
//       const totalRows = countResult[0].total;
//       console.log(totalRows);

//       const totalPages = Math.ceil(totalRows / limit);
//       console.log(totalPages);

//        db.query(
//         `Select * from student where first_name like "${searchValue}" order by ${col} ${order} limit ? offset ?`,
//       // `Select * from student limit ? offset ?`,
//         [limit, offset],
//         (err, rows) => {
//           if(err){
//             res.send(`2nd query error ${err}`)
//           }else{
//              res.render("index", {
//             student: rows,
//             currentPage: page,
//             totalPages: totalPages,
//             totalRows: totalRows,
//             col: col,
//             order: order,
//             searchValue: searchValue,
//           });
//           }
         
//         },
//       );
//     },
//   );
// };

// export default displayData;
let whereClause = "";
let params = [];

// 2. Check Firstname: If we have a value, add condition to whereClause
if (users.firstname.length > 0) {
  whereClause += " AND first_name LIKE ?";
  params.push("%" + users.firstname[0] + "%");
}

// 3. Check Lastname: If we have a value, add condition to whereClause
if (users.lastname.length > 0) {
  whereClause += " AND last_name LIKE ?";
  params.push("%" + users.lastname[0] + "%");
}

// 4. Check Gender: If we have a value, add condition to whereClause
if (users.gender.length > 0) {
  whereClause += " AND gender LIKE ?";
  params.push("%" + users.gender[0] + "%");
}

// 5. Check Email: If we have a value, add condition to whereClause
if (users.email.length > 0) {
  whereClause += " AND email LIKE ?";
  params.push("%" + users.email[0] + "%");
}

// 6. Check Contact: If we have a value, add condition to whereClause
if (users.contact.length > 0) {
  whereClause += " AND phone_number LIKE ?";
  params.push("%" + users.contact[0] + "%");
}

// 7. Check City: If we have a value, add condition to whereClause
if (users.city.length > 0) {
  whereClause += " AND city LIKE ?";
  params.push("%" + users.city[0] + "%");
}

// 8. Build final WHERE string: Add "WHERE 1=1" if we have conditions
let finalWhere = "";
if (whereClause) {
  finalWhere = "WHERE 1=1 " + whereClause;
}

// 9. Build COUNT query with the where clause
const countQuery = `SELECT count(*) as total FROM student ${finalWhere}`;
const countParams = [...params]; // Copy params array for count query

// 10. Build SELECT query with where clause, order, limit, offset
const selectQuery = `SELECT * FROM student ${finalWhere} ORDER BY ${col} ${order} LIMIT ? OFFSET ?`;
const selectParams = [...params, limit, offset]; // Add limit and offset to params

// 11. Run COUNT query first to get total rows
db.query(countQuery, countParams, (err, countResult) => {
  if (err) {
    return res.send(`Count query error: ${err}`);
  }
  
  console.log(countResult);
  const totalRows = countResult[0].total;
  console.log(totalRows);

  const totalPages = Math.ceil(totalRows / limit);
  console.log(totalPages);

  // 12. Run SELECT query to get actual data
  db.query(selectQuery, selectParams, (err, rows) => {
    if (err) {
      return res.send(`Select query error: ${err}`);
    }
    
    // 13. Render the page with results
    res.render("index", {
      student: rows,
      currentPage: page,
      totalPages: totalPages,
      totalRows: totalRows,
      col: col,
      order: order,
      searchValue: searchValue,
    });
  });
});
};

export default displayData;
