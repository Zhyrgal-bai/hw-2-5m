import React from "react";

const User = ({ item }) => {
  return (
    <div className="everyBlock">
      <div className="imgBlock">
        <img className="imgBlockInner" src={item.img} alt={item.name} />
      </div>
      <div>
        <h5>{item.name}</h5>
        <p>{item.age}</p>
        <p>{item.learn}</p>
      </div>
    </div>
  );
};

export default User;
