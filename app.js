const express = require("express");
const app = express();

app.get("/jogos", (req, res) => {
    const jogos = [
        { id: 1, nome: "Minecraft", genero: "Sandbox", ano: 2011 },
        { id: 2, nome: "The Witcher 3", genero: "RPG", ano: 2015 },
        { id: 3, nome: "GTA V", genero: "Ação/Aventura", ano: 2013 },
        { id: 4, nome: "Elden Ring", genero: "Soulslike", ano: 2022 },
        { id: 5, nome: "Portal 2", genero: "Puzzle", ano: 2011 }
    ];
   res.json(jogos);
});

app.use(
   express.static("public")
);

app.listen(3000);