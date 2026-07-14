const express = require("express")

const mongoose = require("mongoose")

const cors = require("cors")

const app = express()

app.use(cors())

app.use(express.json())

mongoose.connect("mongodb://irfanmhdm:irfanmhdm@ac-vmvxcwg-shard-00-00.wegbt74.mongodb.net:27017,ac-vmvxcwg-shard-00-01.wegbt74.mongodb.net:27017,ac-vmvxcwg-shard-00-02.wegbt74.mongodb.net:27017/?ssl=true&replicaSet=atlas-ddqrpe-shard-0&authSource=admin&appName=Cluster0").then(
    () => {
        console.log("MongoDB Connected")
    }
).catch((error) => {

    console.log(error)

})

const Course = mongoose.model("Course", new mongoose.Schema(

    {
        title: String,
        duration: String,
        fees: String,
        trainerName: String,
        startingDate: String,
        endingDate: String

    }
))

app.get("/test", (req, res) => {

    res.send("Hello")
})

app.get("/view-course", async (req, res) => {

    const courses = await Course.find()

    res.json(courses)
})

app.post("/add_course",async  (req, res) => {

    await Course.create(req.body)
    res.json({"status" : "success"})
})


app.listen(3000, () => {
    console.log("Server Started")
})