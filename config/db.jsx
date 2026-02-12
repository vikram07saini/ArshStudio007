import mysql from "mysql2/promise";

export const db = mysql.createPool({
    host:"localhost",
    user:"root",
    password:"admin123",
    database:"arshstudio",
});
try{
const connection = await db.getConnection();
console.log("Database connected Successfully.");
connection.release();
}
catch(err){
    console.error("Database Connection failed:",err);
    process.exit(1);
}
