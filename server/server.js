const express = require("express");
const fs = require("fs");
const cors = require("cors");
 
const app = express();
const PORT = 5000;
 
app.use(cors());
app.use(express.json());
  
const path = require("path");
const FILE_PATH = path.join(__dirname, "venue.json");
 
const readData = () => {
  const data = fs.readFileSync(FILE_PATH);
  return JSON.parse(data);
};
 
const writeData = (data) => {
  fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
};
 
app.get("/readhalls", (req, res) => {
  const halls = readData();
  res.json(halls);
});
 
app.post("/createhall", (req, res) => {
  const halls = readData();
  const newHall = {
    id: Date.now(),
    ...req.body,
  };
 
  halls.push(newHall);
  writeData(halls);
 
  res.json(newHall);
});
 
app.put("/updatehalls/:id", (req, res) => {
  let halls = readData();
  const id = parseInt(req.params.id);
 
  halls = halls.map((hall) =>
    hall.id === id ? { ...hall, ...req.body } : hall
  );
 
  writeData(halls);
  res.json({ message: "Updated successfully" });
});
 
app.delete("/deletehalls/:id", (req, res) => {
  let halls = readData();
  const id = parseInt(req.params.id);
 
  halls = halls.filter((hall) => hall.id !== id);
 
  writeData(halls);
  res.json({ message: "Deleted successfully" });
});
 
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});