import { Router } from "express";

import { Protect } from "../middleware/protect.middleware.js";
import { deleteAccount } from "../controllers/account.controller.js";

const route = Router()

route.post('/api/account/deleteAccount', Protect, deleteAccount)


export { route as accountRoute }