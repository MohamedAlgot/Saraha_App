import { json, Router } from "express";
import { checkUserExits, creatUser } from "../modules/user/user.service.js";

import {
  compare,
  generateToken,
  SYS_MESSAGE,
  verifyToken,
} from "../common/index.js";
import { loginSchema, signUpSchema } from "./auth.validation.js";
import { isValid } from "../middlewares/validation.middleware.js";

import {
  login,
  loginWithToken,
  logout,
  logoutFromAllDevices,
  refreshTokenService,
  sendOTP,
  signUp,
  verifyAccount,
} from "./auth.service.js";
import { isAuthenticated } from "../middlewares/authentication.middleware.js";

const router = Router();

router.post("/sign-Up", isValid(signUpSchema), async (req, res, next) => {
  const creatUser = await signUp(req.body);
  res.status(200).json({
    message: SYS_MESSAGE.CREATED_SUCCESS,
    success: true,
    data: { creatUser },
  });
});

router.post("/login", isValid(loginSchema), async (req, res, next) => {
  //checkemail
  const { refreshToken, accessToken } = await login(req.body);

  res.status(200).json({
    message: "login successfully",
    success: true,
    data: { accessToken, refreshToken },
  });
});

router.post("/refresh-Token",async (req, res, next) => {
  const { authorization } = req.headers;

  const { refreshToken, accessToken } = await refreshTokenService(authorization);
  return res.status(200).json({
    message: "refresh token successfully",
    success: true,
    data: { refreshToken, accessToken },
  });
});

router.patch("/verify-account", async (req, res, next) => {
  await verifyAccount(req.body);
  return res
    .status(200)
    .json({ message: "email verified successfully", success: true });
});

router.post("/send-otp", async (req, res, next) => {
  await sendOTP(req.body);
  return res
    .status(200)
    .json({ message: "send otp successfully", success: true });
});

router.patch(
  "/logout-from-all-devices",
  isAuthenticated,
  async (req, res, next) => {
    await logoutFromAllDevices(req.user);
    return res
      .status(200)
      .json({ message: "logout from all devices", success: true });
  },
);

router.post("/logout", isAuthenticated, async (req, res, next) => {
  await logout(req.payload, req.user);
  return res
    .status(200)
    .json({ message: "logout successfully", success: true });
});

router.post("/login-with-google", async (req, res, next) => {
  const { idToken } = req.body;
  const { accessToken, refreshToken } = await loginWithToken(idToken);
  return res
    .status(200)
    .json({
      message: "login successfully",
      success: true,
      data: { accessToken, refreshToken},
    });
});

export default router;
