import express from "express";
import {registerUser,loginUser} from "../controller/identity-controller.js"

const routes = express.Router();

routes.post("/register",registerUser);
routes.post("/login",loginUser);

export default routes;