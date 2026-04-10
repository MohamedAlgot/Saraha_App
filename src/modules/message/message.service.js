import mongoose from "mongoose";
import { NotFoundException } from "../../common/index.js";
import { messageRepository } from "../../DB/models/message/message.repository.js";

export const sendMessage = async (
  content,
  files,
  receiver,
  userId = undefined,
) => {
  let path = [];
  if (files?.length) {
    path = files.map((file) => {
      return file.path;
    });
  }
  const createdMessage = await messageRepository.create({
    content,
    receiver,
    attachments: path,
    userId,
  });
  return createdMessage;
};

export const getspecificMessage = async (id, userId) => {
  console.log(id);
  

  
  const message = await messageRepository.getOne(
    { receiver:  id , $or: [
      { receiver: userId },
      { sender: userId }
    ] },
    {},
    { populate: [
  { path: "receiver" },
  { path: "sender" }
] },
  );
  console.log(message);
  
  if (!message) throw new NotFoundException("message notfound");
  return message;
};

export const getAllMessage = async (userId) => {
  console.log(userId);
  const messages = await messageRepository.getAll(
    { $or: [{ receiver: userId }, { sender: userId }] },
    {},
    { populate: [{ path: "receiver",select:"userName email" },{ path: "sender",select:"userName email" }] },
  );
  if (messages.length == 0) throw new NotFoundException("messages notfound");
  return messages;
};
