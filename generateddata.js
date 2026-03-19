import express from "express";
import db from "./db.js";
import { faker } from "@faker-js/faker";
let students = [];

for (let i = 1; i <= 20000; i++) {

  const first = faker.person.firstName();
  const last = faker.person.lastName();
  const gender = faker.helpers.arrayElement(["Male", "Female"]);
  const email = faker.internet.email({firstName:first+i,lastName:last}).toLowerCase();
  const contact = faker.string.numeric(10);
  const city = faker.location.city();


  const query = `
  INSERT INTO student 
  (first_name, last_name, gender, email, contact, city)
  VALUES ( ?, ?, ?, ?, ?, ?)
  `;

  db.query(query,[first,last,gender,email,contact,city],(err)=>{
    if (err) {
      console.log("Insert error:", err.message);
    }
  });
  console.log("all data inserted");
}
console.log(" fake students inserted.");