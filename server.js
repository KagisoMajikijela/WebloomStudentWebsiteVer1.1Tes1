const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

// Sample user database (replace with your actual user storage)
const users = {
  "admin": { password: "admin123", currentSessionId: null },
  "user1": { password: "password1", currentSessionId: null }
};

// Middleware
app.use(bodyParser.json());
app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Set to true if using HTTPS
}));

// Login endpoint
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  // Check if user exists
  if (!users[username]) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }
  
  // Check password
  if (users[username].password !== password) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }
  
  // Check if already logged in elsewhere
  if (users[username].currentSessionId) {
    return res.status(401).json({ 
      success: false, 
      message: "Account is already in use on another device" 
    });
  }
  
  // Store session ID
  users[username].currentSessionId = req.sessionID;
  req.session.username = username;
  
  res.json({ success: true, message: "Login successful" });
});

// Logout endpoint
app.post('/logout', (req, res) => {
  const username = req.session.username;
  
  if (username && users[username]) {
    users[username].currentSessionId = null;
  }
  
  req.session.destroy();
  res.json({ success: true, message: "Logged out successfully" });
});

// Check auth status
app.get('/check-auth', (req, res) => {
  const username = req.session.username;
  
  if (!username || !users[username] || users[username].currentSessionId !== req.sessionID) {
    return res.status(401).json({ authenticated: false });
  }
  
  res.json({ authenticated: true, username });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});