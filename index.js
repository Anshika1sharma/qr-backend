import express from "express";
import bodyParser from "body-parser";
import fs from "fs";
import qr from "qr-image";  
import cors from "cors";


const app = express();
const port = 5000;

app.use(cors());         
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/",(req,res) => {
    res.send("hello node my name is anshika");
});

app.post("/generate", (req, res) => {
  const { prompt } = req.body;

  const qr_png = qr.imageSync(prompt, { type: "png" });

  const base64Image = qr_png.toString("base64");

  res.json({
    image: `data:image/png;base64,${base64Image}`,
  });
});

app.listen(port,() => {
    console.log(`Server is currently running on port ${port}`);
});