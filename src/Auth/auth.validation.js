import Joi from "joi"
import { SYS_GENDER, SYS_ROLE } from "../common/index.js";
import { generalFields } from "../middlewares/validation.middleware.js";

export const signUpSchema = Joi.object({
  userName:generalFields.userName,
  email: generalFields.email,
  phoneNumber: generalFields.phoneNumber,
  gender:generalFields.gender,
  role: generalFields.role,
  password: generalFields.password,
  rePassword: generalFields.rePassword,
})
  .or("email", "phoneNumber")
  .required()
  .messages({
    "any.required": "object is required",
  });

export const loginSchema = Joi.object({
  email: Joi.string()
    .pattern(
      /^\w{1,100}@(gmail|yahooo|icloud){1}(.com|.net|.su|.edu|.eg){1,3}$/,
    )
    .messages({
      "string.pattern.base": "invalid email",
    }),
  password: Joi.string()
    .pattern(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    )
    .required()
    .messages({
      "string.pattern.base":
        "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character (e.g., @, #, $, %)",
    }),
});