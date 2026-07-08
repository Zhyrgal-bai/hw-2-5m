import React from "react";

const Numbers = () => {
  const numbersFn = (item) => {
    console.log(item);
  };

  const listNumbers = [1, 2, 3, 4, 5];

  return (
    <div>
      <h2>Numbers</h2>
      {listNumbers.map((item, index) => {
        return (
          <button key={index} onClick={() => numbersFn(item)}>
            {item}
          </button>
        );
      })}
    </div>
  );
};

export default Numbers;
