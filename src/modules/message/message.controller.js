import { Router } from "express";
import { getAllMessage, getspecificMessage, sendMessage } from "./message.service.js";
import { SYS_MESSAGE } from "../../common/index.js";
import { fileUpload } from "../../common/utils/multer.utils.js";
import { isAuthenticated } from "../../middlewares/authentication.middleware.js";

const router = Router();

router.post("/:receiverId/anonymous",fileUpload().array("attachments",2), async (req, res, next) => {
  const { content } = req.body;
  const { receiverId } = req.params;
  const files=req.files;
  const creatMessage =await sendMessage(content,files, receiverId);
  return res.status(200).json({
    message:"message created  successfully",
    success:true,
    data:{creatMessage},
  })
});

router.post("/:receiverId/public",isAuthenticated,fileUpload().array("attachments",2), async (req, res, next) => {
  const { content } = req.body;
  const { receiverId } = req.params;
  const files=req.files;
  const creatMessage =await sendMessage(content,files, receiverId,req.user._id);
  return res.status(200).json({
    message:"message created  successfully",
    success:true,
    data:{creatMessage},
  })
});


router.get("/:id",isAuthenticated,async (req,res,next)=>{
  const {id}=req.params;
  const Message= await getspecificMessage(id,req.user._id);
  return res.status(200).json({success:true,data:Message});
});

router.get("/",isAuthenticated,async (req,res,next)=>{
  const _id=req.user._id;
  const Messages= await getAllMessage(_id);
  return res.status(200).json({success:true,data:{Messages}});
})

export default router;
