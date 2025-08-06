import React from "react";
import useConversation from "../../zustand/useConversation.js";

const Chatuser = () => {
  const { selectedConversation } = useConversation();
  console.log(selectedConversation);
  if (!selectedConversation) {
    return (
      <div className="flex items-center justify-center h-[8vh] bg-gray-900">
        <h1 className="text-white text-sm"> </h1>
      </div>
    );
  }

  return (
    <div className="flex space-x-3 items-center justify-center h-[8vh] bg-gray-900 hover:bg-gray-700 duration-300">
      <div className="avatar avatar-online">
        <div className="w-11 rounded-full">
          <img src="https://img.daisyui.com/images/profile/demo/gordon@192.webp" />
        </div>
      </div>
      <div>
        <h1 className="text-xl">{selectedConversation.fullname}</h1>
        <span className="text-sm">Offline</span>
      </div>
    </div>
  );
};

export default Chatuser;
