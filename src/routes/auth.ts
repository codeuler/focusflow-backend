import { Router  } from "express";
import { validate } from "../middlewares/validate.middleware";
import { RegisterSchema } from "../schemas/auth.schema";
import { register } from "../controllers/auth.controller";

const router = Router();

router.post('/register', validate(RegisterSchema), register)

export default router;