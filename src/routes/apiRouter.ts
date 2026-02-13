import { Router } from 'express';
import { addEmployee, deleteEmployeeById, getEmployeeById, getEmployees, updateEmployeeById } from '@src/services/employeeService';
import { validateEmployeeCreation, validateEmployeeUpdate } from './common/employeeValidation';

const apiRouter = Router();
// api/v1
apiRouter.get('/', (_req, res) => {
  res.json('Welcome to API Router');
});

// ********** Employees routes *********** *

// api/v1/employees - GET
apiRouter.get('/employees', getEmployees);

// api/v1/employees - POST
apiRouter.post('/employee', validateEmployeeCreation(), addEmployee);

// api/v1/employees/:id - GET
apiRouter.get('/employee/:id', getEmployeeById);

// api/v1/employees/:id - PUT
apiRouter.put('/employee/:id', validateEmployeeUpdate(), updateEmployeeById);

// api/v1/employees/:id - DELETE
apiRouter.delete('/employee/:id', deleteEmployeeById);

export default apiRouter;
