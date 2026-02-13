import { Req, Res } from "@src/routes/common/express-types";
import Employee from "@src/models/Employee";
import { validationResult } from "express-validator";

// GET ALL EMPLOYEES
export async function getEmployees(_req: Req, res: Res) {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
}

// ADD EMPLOYEE
export const addEmployee = async (req: Req, res: Res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const employee = new Employee(req.body);
    await employee.save();
    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ message: 'Error adding employee', error });
  }
};

// GET EMPLOYEE BY ID
export async function getEmployeeById(req: Req, res: Res) {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
}

// UPDATE EMPLOYEE
export const updateEmployeeById = async (req: Req, res: Res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ message: 'Error updating employee', error });
  }
};

// DELETE EMPLOYEE
export async function deleteEmployeeById(req: Req, res: Res) {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
}
