const mongoose = require("mongoose")

const EmployeeSchema = new mongoose.Schema({
    name:{
        type: String,
        required:[true,"Employee Name is Mandatory"]
    },
    email:{
        type: String,
        required:[true,"Employee Email is Mandatory"]
    },
    phone:{
        type: String,
        required:[true,"Employee Phone is Mandatory"]
    },
    designation:{
        type: String,
        required:[true,"Employee Designation is Mandatory"]
    },
    salary:{
        type: Number,
        required:[true,"Employee Salary is Mandatory"]
    },
    city:{
        type: string,
    },
    state:{
        type: string,
    }
})
const Employee = new mongoose.model("Employee",EmployeeSchema)

model.exports = Employee