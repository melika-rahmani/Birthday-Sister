import React from "react";

const BirthdayCake = () => {
  return (
    <div>
     
        <img
          // src="/birthday-cake1.gif"
          src={`${import.meta.env.BASE_URL}birthday-cake1.gif`}
          className="w-96 mx-auto"
        />
      
    </div>
  );
};

export default BirthdayCake;
