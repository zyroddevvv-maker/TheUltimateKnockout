const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware to handle form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve your existing frontend files
// This assumes your HTML files are in the same folder as server.js
app.use(express.static(__dirname));

// The "Register" Route
app.post('/register', (req, res) => {
    const userData = req.body;

    // Load existing data or start a new list
    let allData = [];
    if (fs.existsSync('registrations.json')) {
        const fileContent = fs.readFileSync('registrations.json');
        allData = JSON.parse(fileContent);
    }

    // Add new registration
    allData.push(userData);

    // Save back to the file
    fs.writeFileSync('registrations.json', JSON.stringify(allData, null, 2));

    // Success Response
    res.send(`
        <div style="text-align:center; margin-top:50px; font-family:sans-serif;">
            <h1 style="color: #FFD700;">Registration Successful!</h1>
            <p>Your team has been added to TheUltimateKnockout.</p>
            <a href="/">Go Back to Home</a>
        </div>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});