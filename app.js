const express = require("express");
const app = express();

// Middleware pour servir le CSS
app.use(express.static("public"));

// Middleware personnalisé (horaire)
const checkWorkingHours = (req, res, next) => {
  const date = new Date();
  const day = date.getDay(); // 0 = dimanche, 6 = samedi
  const hour = date.getHours();

  const isWeekDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekDay && isWorkingHour) {
    next();
  } else {
    res.send("<h1>⛔ Site disponible du lundi au vendredi, de 9h à 17h</h1>");
  }
};

// Appliquer le middleware à toutes les routes
//app.use(checkWorkingHours);

// Routes
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/home.html");
});

app.get("/services", (req, res) => {
  res.sendFile(__dirname + "/views/services.html");
});

app.get("/contact", (req, res) => {
  res.sendFile(__dirname + "/views/contact.html");
});

// Lancer le serveur
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
