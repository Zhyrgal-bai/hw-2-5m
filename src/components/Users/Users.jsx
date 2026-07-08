import React from "react";
import "./style.css";
import User from "../User/User";

const Users = () => {
  const listUsers = [
      { name: "Nurdin", age: 24, learn: "FullStack", id: 1, guid: "" },
      { name: "Bekzat", age: 20, learn: "Front", id: 2, guid: "", },
      { name: "Zhyrgal", age: 19, learn: "Back", id: 3, guid: "", },
  ];

  return (
    <div className="mainBlock">
      {listUsers.map((item) => {
        return <User key={item.id} item={item} />;
      })}
    </div>
  );
};

export default Users;