require("mongoose")
.connect("mongodb://localhost:27017/WD_JAN_2026_CRUD")
.then(()=>{
    console.log("Database is Connected")
})
.catch(error=>{
    console.log(error)
})