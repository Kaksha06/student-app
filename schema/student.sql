Create database student_demo;
use student_demo;

Create table student(
id bigint primary key auto_increment not null,
first_name varchar(100) not null,
last_name varchar(100) not null,
gender enum("Male","Female") not null,
email varchar(100) unique not null,
contact char(10) unique not null,
city varchar(100) not null
);
truncate table student;
select count(*) from student;

drop table student;