const express = require("express");
const sequelize = require("./config/database");

const Student = require("./models/Student");
const Class = require("./models/Class");
const AttendanceRecord = require("./models/AttendanceRecord");

const app = express();

app.use(express.json());


Student.hasMany(AttendanceRecord);
AttendanceRecord.belongsTo(Student);

Class.hasMany(AttendanceRecord);
AttendanceRecord.belongsTo(Class);


sequelize.sync({ force: true })
    .then(() => {
        console.log("Database synced");
    })
    .catch(err => {
        console.log(err);
    });

app.post("/attendance", async (req, res) => {
    try {
        const record = await AttendanceRecord.create({
            StudentId: req.body.StudentId,
            ClassId: req.body.ClassId,
            date: req.body.date,
            status: req.body.status
        });

        res.json(record);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/attendance", async (req, res) => {
    try {
        const { studentId, date } = req.query;

        const record = await AttendanceRecord.findOne({
            where: {
                StudentId: studentId,
                date: date
            },
            include: [Student, Class]
        });

        res.json(record);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.get("/classes/:id/attendance", async (req, res) => {
    try {
        const records = await AttendanceRecord.findAll({
            where: {
                ClassId: req.params.id
            },
            include: [Student]
        });

        res.json(records);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.get("/students/:id/attendance", async (req, res) => {
    try {
        const records = await AttendanceRecord.findAll({
            where: {
                StudentId: req.params.id
            }
        });

        const total = records.length;

        const present = records.filter(
            r => r.status === "Present"
        ).length;

        const absent = records.filter(
            r => r.status === "Absent"
        ).length;

        res.json({
            total,
            present,
            absent,
            records
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.listen(3000, () => {
    console.log("Server running on port 3000");
});