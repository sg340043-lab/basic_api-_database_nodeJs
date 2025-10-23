const mysql=require("mysql2");
const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"students_db"
})
db.connect((error)=>{
    if(error){
        console.log("database is connection"+error)

    }
    else{
        console.log("database is connected");
    }
});
module.exports=db;