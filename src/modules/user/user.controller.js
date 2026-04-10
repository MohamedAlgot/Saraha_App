import { Router } from "express";
import { getProfile, uploadPic } from "./user.service.js";
import { decrypto } from "../../common/index.js";
import { isAuthenticated } from "../../middlewares/authentication.middleware.js";
import { fileValidation } from "../../middlewares/file-validation.middleware.js";
import { fileUpload } from "../../common/utils/multer.utils.js";

const router = Router();

router.get("/", isAuthenticated, async (req, res, next) => {
  const { user } = req;
  if (user.phoneNumber?.length > 32) {
    user.phoneNumber = decrypto(user.phoneNumber);
  }
  res.status(200).json({ message: "done", success: true, data: { user } });
});

router.patch(
  "/upload-profile-pic",
  isAuthenticated,
  fileUpload().single("img"),
  fileValidation,
  async (req, res, next) => {
    await uploadPic(req.user, req.file);
    return res.json({ message: "upload" });
  },
);

export default router;
