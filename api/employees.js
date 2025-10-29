import express from "express";
import {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../db/queries/employees.js";

const router = express.Router();

router.get("/", (req, res) => res.send(getEmployees()));

router.get("/random", (req, res) => {
  const all = getEmployees();
  if (all.length === 0) return res.status(404).send("No employees available");
  const random = all[Math.floor(Math.random() * all.length)];
  res.send(random);
});

router.get("/:id", (req, res) => {
  const employee = getEmployee(+req.params.id);
  if (!employee) return res.status(404).send("Employee not found");
  res.send(employee);
});

router.post("/", (req, res) => {
  if (!req.body) return res.status(400).send("Request body is required");
  const { name } = req.body;
  if (!name || typeof name !== "string")
    return res.status(400).send("Name is required");
  const newEmployee = createEmployee(name);
  res.status(201).send(newEmployee);
});

router.put("/:id", (req, res) => {
  const { name } = req.body;
  if (!name || typeof name !== "string")
    return res.status(400).send("Name is required");
  const updated = updateEmployee(+req.params.id, name);
  if (!updated) return res.status(404).send("Employee not found");
  res.send(updated);
});

router.delete("/:id", (req, res) => {
  const deleted = deleteEmployee(+req.params.id);
  if (!deleted) return res.status(404).send("Employee not found");
  res.send(deleted);
});

export default router;
