const showData = (req, res) => {
  try {
    const searchValue = req.query.search || "";

    // 🔹 Symbol → field map
    const fieldMap = {
      "$": "firstname",
      "^": "lastname",
      "%": "gender",
      "*": "email",
      "[": "contact",
      "]": "city",
    };

    // 🔹 Store parsed values
    let users = {
      firstname: [],
      lastname: [],
      gender: [],
      email: [],
      contact: [],
      city: [],
    };

    // 🔹 Step 1: Split string into tokens
    const tokens = searchValue.split(/(?=[$^%*\[\]])/);

    // 🔹 Step 2: Parse tokens
    tokens.forEach(token => {
      const prefix = token[0];
      const value = token.slice(1);

      if (fieldMap[prefix] && value) {
        users[fieldMap[prefix]].push(value);
      }
    });

    console.log("Parsed:", users);

    // 🔹 Step 3: Build dynamic SQL
    let conditions = [];
    let values = [];

    const addCondition = (field, arr) => {
      if (arr.length > 0) {
        const sub = arr.map(() => `${field} LIKE ?`).join(" OR ");
        conditions.push(`(${sub})`);

        arr.forEach(val => values.push(`%${val}%`));
      }
    };

    // Apply for all fields
    Object.keys(users).forEach(field => {
      addCondition(field, users[field]);
    });

    // 🔹 Step 4: Final query
    const whereClause = conditions.length
      ? "WHERE " + conditions.join(" AND ")
      : "";

    const sql = `SELECT * FROM users ${whereClause}`;

    console.log("SQL:", sql);
    console.log("Values:", values);

    // 🔹 Step 5: Execute query
    connection.query(sql, values, (err, result) => {
      if (err) throw err;

      // render EJS page
      res.render("display", { data: result });
      // OR: res.json(result);
    });

  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
};
