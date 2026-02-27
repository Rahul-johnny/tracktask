import express from 'express'
import cors from 'cors'
import cont from './database.js'
import Register from './register.js'
import bcrypt from 'bcrypt'
import nodemailer from 'nodemailer'
import jwt from 'jsonwebtoken'
import Task from './task.js'
import authMiddleware from './authMiddleware.js'






const server = express()
server.use(express.json())
server.use(cors({
  origin: '*'
}))
cont()
const SECRET_TOKEN = 'RAHUL_TRACK_TASK'


server.post('/api/register', async (req, res) => {
  const {
    password,
    ...ressave
  } = req.body;
  console.log(req.body)
  const hashpassword = await bcrypt.hash(password, 10);
  const regsave = await new Register({
    ...ressave,
    password: hashpassword
  }).save()
  res.send({
    regsave,
    message: "register saved"
  })
})


server.post('/api/login', async (req, res) => {
  try {
    const check = await Register.findOne({ email: req.body.email }, { role: 1, email: 1, name: 1, password: 1 }).lean();

    if (!check) { return res.status(404).json({ message: "User not found" }); }

    const checkpassword = await bcrypt.compare(req.body.password, check.password);

    if (!checkpassword) { return res.status(401).json({ message: "Invalid password" }); }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "shortflim00100@gmail.com",
        pass: "nuew fagn tvsa pzar"
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const otpsave = await Register.updateOne({ email: req.body.email }, { $set: { otp: otp } });


    const mailOptions = {
      from: "shortflim00100@gmail.com",
      to: req.body.email,
      subject: "Your OTP Code",
      text: `Your OTP is ${otp}. `
    };

    await transporter.sendMail(mailOptions);
    res.send({ message: "OTP sent to email!" });

  } catch (error) {

    console.error(`connection err:${error.message}`)
  }

});


server.post("/api/verifyotp", async (req, res) => {
  const { email, otp } = req.body
  const check = await Register.findOne({ email, otp: otp.toString() }).lean();

  let token;

  if (check) {
    const { password, ...otherdata } = check
    token = jwt.sign({ ...otherdata }, SECRET_TOKEN)
    res.send({ token, message: "login successfully" })
  } else {
    res.send({ message: 'verification failed' })
  }

});


server.get("/api/employees", async (req, res) => {
  try {
    const employees = await Register.find({ role: "employee" });
    res.json(employees);
  } catch (error) {
    console.log('ERROR : ', error);
    res.status(500).json({ message: error.message });
  }
});

server.get("/api/gettask", authMiddleware(['admin']), async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("employee", "name email role");

    res.json(tasks);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

server.post("/api/task", authMiddleware(['admin']), async (req, res) => {
  try {
    console.log("Incoming Task:", req.body);

    const newTask = new Task(req.body);
    const savedTask = await newTask.save();

    res.status(201).json({
      message: "Task saved successfully",
      data: savedTask
    });

  } catch (error) {
    console.error("Task Save Error:", error);
    res.status(500).json({
      message: "Failed to save task",
      error: error.message
    });
  }
});


server.get(
  "/api/mytasks",
  authMiddleware(["employee"]),   
  async (req, res) => {
    try {

      const employeeId = req.user._id; 

      const tasks = await Task.find({
        employee: req.user._id
      });

      res.status(200).json(tasks);

    } catch (error) {
      res.status(500).json({ message: "Error fetching tasks" });
    }
  });
server.get('/', (req, res) => {
  res.send('welcome man')
})

server.listen(5000, () => {
  console.log("server running")
})