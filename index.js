const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const pool = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'delta_app',
    password: 'YOUR_PASSWORD',
});

let getUser = () => {
    return [
        faker.string.uuid(),
        faker.internet.username(),
        faker.internet.email(),
        faker.internet.password(),
    ];
}

app.get("/", (req, res) => {
    let q = "SELECT COUNT(*) FROM user";
    pool.query(q, (err, result) => {
        if (err) {
            console.log(err);
            return res.send("Some error in DB");
        }
        let count = result[0]["COUNT(*)"];
        res.render("home.ejs", { count });
    });
});

app.get("/user", (req, res) => {
    let q = "SELECT * FROM user";
    pool.query(q, (err, users) => {
        if (err) {
            console.log(err);
            return res.send("Some error in DB");
        }
        res.render("showusers.ejs", { users });
    });
});

app.get("/user/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/user", (req, res) => {
    let { username, email, password } = req.body;
    let id = faker.string.uuid(); 
    
    let q = `INSERT INTO user (id, username, email, password) VALUES ('${id}', '${username}', '${email}', '${password}')`;
    
    pool.query(q, (err, result) => {
        if (err) {
            console.log(err);
            return res.send("Some error in DB");
        }
        res.redirect("/user");
    });
});

app.get("/user/delete", (req, res) => {
    res.render("delete.ejs");
});

app.delete("/user", (req, res) => {
    let { email, password: formPassword } = req.body;
    let q = `SELECT * FROM user WHERE email = '${email}'`;
    
    pool.query(q, (err, result) => {
        if (err) {
            console.log(err);
            return res.send("Some error in DB");
        }
        
        if (result.length === 0) {
            return res.send("No user found with that email.");
        }

        let user = result[0];
        
        if (formPassword != user.password) {
            res.send("Incorrect Password.");
        } else {
            
            let q2 = `DELETE FROM user WHERE email = '${email}'`;
            pool.query(q2, (err, result) => {
                if (err) {
                    console.log(err);
                    return res.send("Some error in DB");
                }
                res.redirect("/user");
            });
        }
    });
});


app.get("/user/:id/edit", (req, res) => {
    let { id } = req.params;
    let q = `SELECT * FROM user WHERE id = '${id}'`;

    pool.query(q, (err, result) => {
        if (err) {
            console.log(err);
            return res.send("Some error in DB");
        }
        let user = result[0];
        console.log(user);
        res.render("edit.ejs", { user });
    });
});

app.patch("/user/:id", (req, res) => {
    let { id } = req.params;
    let { password: formPassword, username: newUsername } = req.body;
    let q = `SELECT * FROM user WHERE id = '${id}'`;

    pool.query(q, (err, result) => {
        if (err) {
            console.log(err);
            return res.send("Some error in DB");
        }

        let user = result[0];
        if (formPassword != user.password) {
            res.send("Incorrect Password.");
        } else {
            let q2 = `UPDATE user SET username = '${newUsername}' WHERE id = '${id}'`;
            pool.query(q2, (err, result) => {
                if (err) {
                    console.log(err);
                    return res.send("Some error in DB");
                }
                res.redirect("/user");
            });
        }
    });
});

app.listen("8080", () => {
    console.log("Server is listening on port 8080");
});