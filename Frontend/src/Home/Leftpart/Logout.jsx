import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { BiSolidLogOutCircle } from "react-icons/bi";
import axios from "axios";
import Cookies from "js-cookie";

const Logout = () => {
  const [loading, setAllLoading] = useState(false);
  const handleLogOut = async () => {
    try {
      const res = await axios.post("/api/user/logout");
      localStorage.removeItem("chatApp");
      Cookies.remove("jwt");
      setAllLoading(false);
      alert("logged out successfully");
      window.location.reload();
    } catch (error) {
      console.log("Error while logging out:", error);
    }
  };
  return (
    <div className="h-[10vh]">
      <div>
        <BiSolidLogOutCircle
          onClick={handleLogOut}
          className="text-5xl text-white  hover:bg-slate-700 duration-300 cursor-pointer rounded-full p-2 ml-2 mt-2"
        />
      </div>
    </div>
  );
};

export default Logout;
