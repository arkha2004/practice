import dotenv from "dotenv"


dotenv.config({path:"./src/.env"})


console.log("Hello");
console.log(process.env.abc);