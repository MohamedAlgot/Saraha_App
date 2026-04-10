import Joi from "joi";
import { BadRequestException, SYS_GENDER, SYS_ROLE } from "../common/index.js";

export const isValid = (Schema) => {
  return (req, res, next) => {
    const validtionResult = Schema.validate(req.body, {
      abortEarly: false,
    });
    if (validtionResult.error) {
      let errMessage = validtionResult.error.details.map((err) => {
        return { message: err.message, path: err.path };
      });
      throw new BadRequestException("validation error", errMessage);
    }

    next();
  };
};

export const generalFields={
      userName: Joi.string()
        .min(2)
        .max(10)
        .trim()
        .messages({
          "string.min": "username at least 2 chars",
          "string.base": "userName must of type string",
          "any.required": "userName is required",
        })
        .required(),
      email: Joi.string()
        .pattern(
          /^\w{1,100}@(gmail|yahooo|icloud){1}(.com|.net|.su|.edu|.eg){1,3}$/,
        )
        .messages({
          "string.pattern.base": "invalid email",
        }),
      phoneNumber: Joi.string()
        .pattern(/^(01|00201|\+201)[0125]{1}[0-9]{8}$/)
        .messages({
          "string.pattern.base": "phoneNumber must be a valid EGYBT number",
        }),
      gender: Joi.number()
        .valid(...Object.values(SYS_GENDER))
        .default(0),
      role: Joi.number()
        .valid(...Object.values(SYS_ROLE))
        .default(0),
      password: Joi.string()
        .pattern(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        )
        .required()
        .messages({
          "string.pattern.base":
            "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character (e.g., @, #, $, %)",
        }),
      rePassword: Joi.string()
        .valid(Joi.ref("password"))
        .required()
        .messages({ "any.only": "must rePassword match password " }),
}