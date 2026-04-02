const express = require("express");
const cors = require("cors");
const fs = require("fs");

let users = require("./sample.json");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/users", (req,res) => {
    return res.json(users);
})

app.delete("/users/:id", (req, res) => {
    let id = Number(req.params.id);

    users = users.filter((user) => user.id !== id);

    fs.writeFile("./sample.json", JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({ message: "Error deleting user" });
        }
        return res.json(users);
    });
});

app.post("/users", (req,res) => {
    let {name, age, city} = req.body;
    if(!name || !age || !city) {
        res.status(400).send({message: "All Fields Required"});
    }
    let id = Date.now();
    users.push({id,name,age,city});
    fs.writeFile("./sample.json", JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({ message: "Error adding user" });
        }
        return res.json({message : "User added successfully"});
    });
})

app.patch("/users/:id", (req,res) => {
    let id = Number(req.params.id);
    let {name, age, city} = req.body;
    if(!name || !age || !city) {
        res.status(400).send({message: "All Fields Required"});
    }
    let index = users.findIndex((user) => user.id == id);
    users.splice(index, 1, {...req.body});

    fs.writeFile("./sample.json", JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({ message: "Error updating user" });
        }
        return res.json({message : "User updated successfully"});
    });
})

app.listen(3000, ()=>{
    console.log("Backend running on port 3000");
})