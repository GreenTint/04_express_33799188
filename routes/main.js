// Create a new router
const express = require("express");
const router = express.Router();

// Handle the main routes

router.get("/", (req, res) => res.send("Hello World!")); 

//about 
router.get('/about', (req, res) => 
  res.send(`
    <h1>About Me</h1>
    <p>Hello! My name is Alamagan. I'm a second-year Computer Science student at Goldsmiths University of London. I enjoy coding, learning new technologies, and working on creative projects that solve real-world problems.</p>
    <p>In my free time, I like playing video games and watching anime.</p>
  `)
);

//contact 
router.get('/contact', (req, res) => 
  res.send(`
    <h1>Contact Me</h1>
    <p><strong>Email:</strong> alamaganbilaal123@gmail.com</p>
    <p><strong>Phone:</strong> 07366138821</p>
    <p><strong>University:</strong> Goldsmiths University of London</p>
  `)
);
//date
router.get('/date', (req, res) => {
  const today = new Date(); // Get current date and time
  res.send(`
    <h1>Current Date and Time</h1>
    <p>${today}</p>
  `);
});

// Export the router object so index.js can access it
module.exports = router;
