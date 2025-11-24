import express from 'express';
import { getUsers,  getusersById,} from "../controllers/userControllers.js";

const routes =express.Router();

// route han pag kuha tanan ng users
routes.get("/users",getUsers);
router.get("/users/:id", getusersById);

export default routes;