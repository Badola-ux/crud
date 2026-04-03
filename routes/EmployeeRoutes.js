const EmployeeRouter = require("express").Router()
const {encoder} = require("../middlewares/index")

const {
    homePage,
    createPage,
    storePage,
    editPage,
    updatePage
} = require("../controllers/EmployeeController")

EmployeeRouter.get("", homepage)
EmployeeRouter.get("/create", createPage)
EmployeeRouter.post("/store", encoder, storePage)
EmployeeRouter.get("/delete/:_id", deletePage)
EmployeeRouter.get("/edit/:_id", editPage)
EmployeeRouter.get("/update/:_id",encoder, updatePage)

module.exports = EmployeeRouter