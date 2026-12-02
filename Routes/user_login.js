import express from "express";
import {register} from "../Controller/register.js"
import {verify} from "../middlewares/verify.js"
let router=express.Router()
router.post("/login",login)
router.post("/register",register)
export default router