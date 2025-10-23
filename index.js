const express=require("express");
const app=express();
const db=require("./db");
app.use(express.json());

app.get("/students",(req,res)=>{
    const studentId = req.params.id;
    db.query("SELECT * FROM students ORDER BY age ASC LIMIT 3",(error,result)=>{
        if(error){
            res.status(500).json({message:"server is running"});

        }
        else{
            res.status(200).json(result)
        }

    })

});

app.get("/students/count", (req, res) => {
    db.query("SELECT COUNT (*) AS total FROM students", (error, result) => {
        if (error) {
            res.status(500).json({ msg: "Server internal error" });
        } 
        else {
            res.status(200).json(result);
        }
    });
});

app.get("/top3",(req,res)=>{
    //const sql = "SELECT * FROM students ORDER BY age ASC LIMIT 3";
    const studentId = req.params.id;
    db.query("SELECT * FROM students ORDER BY age ASC LIMIT 3",(error,result)=>{
        if(error){
            res.status(500).json({message:"server is running"});

        }
        else{
            res.status(200).json(result)
        }

    })

});

//5 question
app.get("/students/:id", (req, res) => {
  const studentId = req.params.id;
  const sql = "SELECT * FROM students WHERE id = ?";

  db.query(sql, [studentId], (error, result) => {
    if (error) {
      res.status(500).json({ message: "Server error", error });
    } else if (result.length === 0) {
      res.status(404).json({ message: "Student not found" });
    } else {
      res.status(200).json(result[0]);
    }
  });
});

//9 question
// app.get("/students/search/:name", (req, res) => {
//   const searchName = req.params.name;
//   const sql = "SELECT * FROM students WHERE name LIKE ?";

//   db.query(sql, [`%${searchName}%`], (error, result) => {
//     if (error) {
//       res.status(500).json({ message: "Server error", error });
//     } else if (result.length === 0) {
//       res.status(404).json({ message: "No students found" });
//     } else {
//       res.status(200).json(result);
//     }
//   });
// });

app.get("/students/search/:name",(req,res)=>{
  const name=req.params.name;
  const chaName=[`%${name}%`];
  db.query("SELECT * FROM students WHERE name LIKE ?",chaName,(error,result)=>{
    if(error){
      res.status(500).json("server enternal error");
    }
    else{
        res.status(201).json(result);
    }
  })
})






app.post("/students",(req,res)=>{
const {name,age,address}=req.body;
db.query("INSERT INTO students (name,age,address)  VALUES (?,?,?)",[name,age,address],(error,result)=>{
    if(error){
        res.status(500).json({message: "server  enternal error"+error})

    }
    else{
        res.status(201).json({massage:'insert successfully',name:name,age:age,address:address});
    }

})
});

app.put("/students/:id",(req,res)=>{
const id=parseInt(req.params.id);
const {name,age,address}=req.body;
const sql="UPDATE students set name=?,age=?,address=? WHERE id=?"
db.query(sql,[name,age,address,id],(error,result)=>{
    if(error){
       res.status(500).json("error");
    }
    else{
        res.status(200).json(result);
    }
})
});

app.delete("/students/:id",(req,res)=>{
const id=parseInt(req.params.id);
const sql="DELETE FROM students WHERE id=?";
db.query(sql,[id],(error,result)=>{
    if(error){
       res.status(500).json("error");
    }
    else{
        res.status(200).json(result);
    }

})

})

app.listen(6000,()=>{
    console.log("server is running on port:6000");
})