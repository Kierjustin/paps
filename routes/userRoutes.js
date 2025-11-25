import express from 'express';
import { getUsers, getUsersById,} from "../controllers/usersControllers.js";

const routes =express.Router();

// route han pag kuha tanan ng users
routes.get("/users",getUsers);
routes.get("/users/:id", getUsersById);

export default routes;