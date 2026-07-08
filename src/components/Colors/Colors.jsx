import React from "react";

const Colors = () => {
  const colorsFn = (item) => {
    console.log(item);
  };

  const listColors = ["red", "yellow", "green", "blue"];

  return (
    <div>
      <h2>Colors</h2>
      {listColors.map((item, index) => {
        return (
          <button key={index} onClick={() => colorsFn(item)}>
            {item}
          </button>
        );
      })}
    </div>
  );
};

export default Colors;
