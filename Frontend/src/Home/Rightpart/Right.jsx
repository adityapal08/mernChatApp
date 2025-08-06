import React from "react";
import Chatuser from "./Chatuser.jsx";
import Messages from "./Messages.jsx";
import Typesend from "./Typesend.jsx";
import Message from "./Message.jsx";

const Right = () => {
  return (
    <div className="w-[70%] bg-slate-900 text-white">
      <Chatuser />
      <div
        className="overflow-y-auto"
        style={{ maxHeight: "calc(92vh - 8vh)" }}
      >
        <Messages />
      </div>

      <Typesend />
    </div>
  );
};

export default Right;
