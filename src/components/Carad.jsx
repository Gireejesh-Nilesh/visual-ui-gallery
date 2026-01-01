import React from "react";

const Carad = (props) => {
  return (
    <>
      <div
        style={{ marginTop: "-25%" }}
        className="h-full w-[70%] rounded-2xl overflow-hidden"
      >
        <img src={props.elem.img} alt="" className="object-cover rounded-2xl" />
      </div>
      <div
        style={{ padding: "2rem" }}
        className="flex-col items-center justify-center hidden group-hover:flex "
      >
        <h1 className="text-blue-300 text-2xl font-bold ">
          {props.elem.title}
        </h1>
        <p className="text-base font-semibold text-center text-gray-400">
          {props.elem.desc}
        </p>
      </div>
    </>
  );
};

export default Carad;
