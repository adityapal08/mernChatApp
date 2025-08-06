import React from "react";
import User from "./User.jsx";
import useGetAllUsers from "../../context/useGetAllUsers.jsx";
import axios from "axios";

const Users = () => {
  const [allUsers, loading] = useGetAllUsers();
  console.log(allUsers);
  return (
    <div>
      <h1 className="px-8 py-2 text-white font-semibold bg-slate-800 rounded-md">
        Messages
      </h1>
      <div
        className="py-2 flex-1 overflow-y-auto hide-scrollbar"
        style={{ maxHeight: "calc(84vh - 18vh)" }}
      >
        {Array.isArray(allUsers) &&
          allUsers.map((user, index) => <User key={index} user={user} />)}
      </div>
    </div>
  );
};

export default Users;
