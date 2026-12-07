import express from "express";
import { MENU } from "./menu.js";

const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("«🍜 Хоолны цэсний server ажиллаж байна!");
});

app.get("/menu", (req, res) => {
  const menu = MENU.map((food) => food);
  res.send(menu);
});

app.get("/count", (req, res) => {
  const count = MENU.length;
  res.send(count);
});

app.get("/random", (req, res) => {
  const randomId = Math.floor(Math.random() * MENU.length);
  const randomFood = MENU.find((food) => {
    return food.id === randomId;
  });
  res.json(randomFood);
});

app.get("/names", (req, res) => {
  const name = MENU.map((food) => food.name);
  res.send(name);
});

app.get("/drinks", (req, res) => {
  const drinks = MENU.filter((food) => food.type === "drink");
  const drinksName = drinks.map((drink) => drink.name);
  res.send(drinksName);
});

app.get("/cheap", (req, res) => {
  const cheap = MENU.filter((food) => food.price <= 5000);
  const cheapName = cheap.map((food) => food.name);
  res.send(cheapName);
});

app.get("/popular", (req, res) => {
  const pop = MENU.filter((dish) => dish.popular === true);
  const popName = pop.map((dish) => dish.name);
  res.send(popName);
});

app.listen(4000, (error) => {
  if (error) throw error;
  console.log(`http://localhost:${PORT}`);
});
