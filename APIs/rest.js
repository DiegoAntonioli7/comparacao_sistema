const express = require('express');
const app = express();

app.get('/test', (req, res) => {
    res.json({
        message: "Hello from Node.js",
        timestamp: Date.now()
    });
});

app.listen(3000, () => {
    console.log("Node API running on port 3000");
});