import React, { useState } from "react";
import useConsersation from "../zustand/useConversation.js";
import axios from "axios";

function useSendMessage() {
  const [loading, setLoading] = useState(false);
  const { messages, setMessages, selectedConversation } = useConsersation();
  const sendMessages = async (message) => {
    setLoading(true);
    try {
      const res = await axios.post(
        `/api/message/send/${selectedConversation._id}`,
        { message }
      );
      setMessages([...messages, res.data]);
      setLoading(false);
    } catch (error) {
      console.log("Error while sending messages: ", error);
      setLoading(false);
    }
  };
  return { loading, sendMessages };
}

export default useSendMessage;
