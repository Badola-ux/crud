const Employee = require("../models/employee")
async function homepage(req, res){   //API
    try {
        let data = await Employee.find()
        res.render("home.hbs",{
        title:"Home",
        data:data
    })
    } catch (error) {
        console.log(error)
        res.render("home.hbs",{
        title:"Home",
        data:[]
    })
    }  
}

async function createPage(req, res){

    try{
        var data = new Employee(req.body)
        await data.save()
        res.redirect("/")
    } catch (error){
        let errorMessage = {}
        error.errors.name ? errorMessage.name = error.errors.name.message:""
        error.errors.email ? errorMessage.email = error.errors.email.message:""
        error.errors.phone ? errorMessage.phone = error.errors.phone.message:""
        error.errors.designation ? errorMessage.designation = error.errors.designation.message:""
        error.errors.salary ? errorMessage.salary = error.errors.salary.message:""
    res.render("create.hbs",{
        title: "Create Record",
        data:data,
        errorMessage: errorMessage
    })
}
}

async function storePage(req, res){
    console.log("req.body")
    res.render("create.hbs",{
        title: "Create Record",
        data:{},
        errorMessage:{
            name:"",
            email:"",
            phone:"",
            designation:"",
            salary:""
        }
    })
}

async function deletePage(req,res){
    try {
        let data = await Employee.findOne({_id: req.params._id})
        await data.deleteOne()
        res.redirect("/")
    } catch (error) {
        console.log(error)
        res.redirect("/")
    }
}

async function editPage(req,res){
    try {
        let data = await Employee.findOne({_id: req.params._id})
        res.render("update.hbs",{
        title: "Update Record",
        data: data,
        errorMessage: {
            name: "",
            email: "",
            phone: "",
            designation: "",
            salary: ""
        }
    })
    } catch (error) {
        console.log(error)
        res.redirect("/")
    }
}

async function updatePage(req,res){
    try {
        var data = await Employee.findOne({_id: req.params._id})
        if(data){
            data.name = res.body.name
            data.email = res.body.email
            data.phone = res.body.phone
            data.designation = res.body.designation
            data.salary = res.body.salary
            data.city = res.body.city
            data.state = res.body.state
            await data.save()
        }
        res.redirect("/")
    } catch (error) {
        console.log(error)
        let errorMessage = {}
        error.errors.name ? errorMessage.name = error.errors.name.message:""
        error.errors.email ? errorMessage.email = error.errors.email.message:""
        error.errors.phone ? errorMessage.phone = error.errors.phone.message:""
        error.errors.designation ? errorMessage.designation = error.errors.designation.message:""
        error.errors.salary ? errorMessage.salary = error.errors.salary.message:""
    res.render("update.hbs",{
        title: "Update Record",
        data:data,
        errorMessage: errorMessage
    })
    }
}

module.exports = {
    homepage:homepage,
    createPage:createPage,
    storePage:storePage,
    deletePage:deletePage,
    editPage:editPage,
    updatePage:updatePage,
}