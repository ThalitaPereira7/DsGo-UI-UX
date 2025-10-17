import React from "react";
import pointer from "../assets/pointer.png";
import { Link } from "react-router-dom";

export default function Button() {
  return (
    <div>
      <img src={pointer} alt="cursor" />
      <Link
        to="/home"
        aria-label="Entrar na plataforma DSGO"
        className="bg-[#45A7FE] text-black px-6 py-2 rounded-[50px] text-xl inline-block text-center ml-10 font-bold"
      >
        Entrar
      </Link>
    </div>
  );
}
