const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;
const multer = require("multer");
const axios = require("axios");
// require("dotenv").config();
const fs = require("fs");


// storing images using multer
const upload = multer({
  dest: "uploads/"
});

app.use(cors());

app.get("/",(req,res)=>{
    res.send("hello , backend is working")
})

app.post("/generate", upload.single("image"), async (req, res) => {

   
  try {

    console.log("Image received");

    const imagePath = req.file.path;

     const imageBuffer = fs.readFileSync(req.file.path);


// here ill be connecting to trellis and sending the imageBuffer or base4 to it , and will recieve a .GLB file from it . this .GLB will be stored in variable and forward to frontend as response
  
modelURL= "https://modelviewer.dev/shared-assets/models/Astronaut.glb";

    res.json({
      success: true,
      modelURL: modelURL
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Generation failed"
    });

  }
})

app.listen(port, ()=>{
    console.log("Server is running on " + port);})