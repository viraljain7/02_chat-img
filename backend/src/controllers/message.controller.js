import cloudinary from "../lib/cloudinary.js";
import Message from "../models/message.model.js";
import User from "../models/user.model.js";

const getUserForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    const users = await User.find({
      _id: { $ne: loggedInUserId },
    }).select("-password");

    return res.status(200).json(users);
  } catch (error) {
    console.error("getUserForSidebar Error:", error.message);
    return res.status(500).json({
      message: "Internal server error in getUserForSidebar",
    });
  }
};

const getMessages = async (req, res) => {
  try {
    const { id: userToChatID } = req.params;
    const senderId = req.user._id;

    // Ensure ObjectId
    const receiverId = new mongoose.Types.ObjectId(userToChatID);

    const messages = await Message.find({
      $or: [
        { senderId: senderId, receiverId: receiverId },
        { senderId: receiverId, receiverId: senderId },
      ],
    })
      .sort({ createdAt: 1 }) // oldest → newest
      .lean(); // faster, plain JS objects

    return res.status(200).json(messages);


  } catch (error) {
    console.error("getMessages Error:", error.message);
    return res.status(500).json({
      message: "Internal server error in getMessages",
    });
  }
};

const sendMessage = async (req, res) => {
    try {
      const { id: receiverId } = req.params;
      const {text,image}=req.body;
      const senderId = req.user._id;

      let imageUrl;

      if(image){
            const uploadRes = await cloudinary.uploader.upload(image);
            imageUrl=uploadRes.secure_url;
      }

      const newMessage = await Message.create({
        senderId,
        receiverId: new mongoose.Types.ObjectId(receiverId),
        text,
        image: imageUrl,
      });
  
      // TODO: emit socket.io event here
  
      return res.status(201).json(newMessage);
  
  
    } catch (error) {
      console.error("sendMessage Error:", error.message);
      return res.status(500).json({
        message: "Internal server error in sendMessage",
      });
    }
  };

export { getUserForSidebar, getMessages,sendMessage };
