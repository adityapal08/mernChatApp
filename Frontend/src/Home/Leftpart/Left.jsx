import React from "react";
import Search from "./Search.jsx";
import Users from "./Users.jsx";
import Logout from "./Logout.jsx";

const Left = () => {
  return (
    <div className="w-[30%] bg-black text-white">
      <Search />
      <div
        className="py-2 flex-1 overflow-y-auto hide-scrollbar"
        style={{ minHeight: "calc(84vh - 18vh)" }}
      >
        <Users />
      </div>

      <Logout />
    </div>
  );
};

export default Left;
