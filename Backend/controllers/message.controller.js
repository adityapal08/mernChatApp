import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";

export const sendMessage = async (req, res) => {
  // console.log("send");
  try {
    const { message } = req.body;
    const { id: receiverId } = req.params; //receiverid
    const senderId = req.user._id;

    let conversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });
    if (!conversation) {
      conversation = await Conversation.create({
        members: [senderId, receiverId],
      });
    }
    const newMessage = await Message({
      senderId,
      receiverId,
      message,
    });
    if (newMessage) {
      conversation.messages.push(newMessage._id);
    }
    // await conversation.save();
    //await newMessage.save();
    await Promise.all([conversation.save(), newMessage.save()]); //run both saves in parallel
    res.status(200).json({ message: "Message sent successfully", newMessage });
  } catch (error) {
    console.log("Error in send message:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { id: receiverId } = req.params; //receiverid
    const senderId = req.user._id;
    let conversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    }).populate("messages");
    if (!conversation) {
      return res.status(201).json([]); //no message found
    }
    const messages = conversation.messages;
    res.status(200).json(messages);
  } catch (error) {
    console.log("Error in getMessages: ", error);
    res.status(500).json({ error: "Internal server error " });
  }
};
