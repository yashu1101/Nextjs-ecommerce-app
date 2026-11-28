import { Router } from "express";
import { addAddress, getAddress, updateAddress } from "../controllers/address.controller.js";
import { Protect } from "../middleware/protect.middleware.js";

const route = Router()

route.post('/api/checkout/address', Protect, addAddress)
route.patch('/api/checkout/address/update', Protect, updateAddress)
route.get('/api/checkout/address', Protect, getAddress)

export { route as addressRoute }