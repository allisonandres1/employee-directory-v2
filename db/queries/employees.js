import employees from "../employees.js";

export function getEmployees() {
  return employees;
}

export function getEmployee(id) {
  return employees.find((e) => e.id === id);
}

export function createEmployee(name) {
  const newEmployee = {
    id: employees.length + 1,
    name,
  };
  employees.push(newEmployee);
  return newEmployee;
}

export function updateEmployee(id, name) {
  const employee = employees.find((e) => e.id === id);
  if (!employee) return null;
  employee.name = name;
  return employee;
}

export function deleteEmployee(id) {
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) return null;
  return employees.splice(index, 1)[0];
}
