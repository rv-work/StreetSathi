import express from 'express';
import { AddVehicle, GetAvailableVehicles, MakeAvailble, MyVehicles } from '../Controllers/VehicleController.js';
import { verifyToken } from '../Middleware/Verify.js';
import upload from '../Middleware/upload.js';


const vehicleRouter = express.Router();

vehicleRouter.post('/add', verifyToken  , upload.single('photo'),  AddVehicle);

vehicleRouter.get('/my-vehicles', verifyToken, MyVehicles);

vehicleRouter.post('/:vehicleId/make-available', verifyToken, MakeAvailble);

vehicleRouter.post('/request-truck', verifyToken, GetAvailableVehicles);

export default vehicleRouter;
