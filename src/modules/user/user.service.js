import { NotFoundException, SYS_MESSAGE } from "../../common/index.js";
import { userRepository } from "../../DB/models/user/user.repository.js";
import fs from "node:fs";
export const checkUserExits = async (filter) => {
  return await userRepository.getOne(filter);
};

export const creatUser = async (item) => {
  return await userRepository.create(item);
};

export const getProfile = async (filter) => {
  return await userRepository.getOne(filter);
};

export const uploadPic = async (user,file) => {
  const updatedUser = await userRepository.update(
    { _id: user._id },
    { profilePic: file.path },
  );
  if(!updatedUser)throw new NotFoundException(SYS_MESSAGE.USER_NOT_FOUND);
 if(fs.existsSync(user.profilePic)) fs.unlinkSync(user.profilePic);
  return updatedUser;
};
