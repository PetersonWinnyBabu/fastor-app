import React from "react";

import { Link } from "react-router-dom";

const RestaurantCard = (props) => {
  const { resData } = props;
  const { id, name, address, imageURL, rating } = resData;

  return (
    <Link to={{ pathname: `/details/${id}` }}>
      <li className="w-80 h-135 flex flex-col items-center  rounded shadow-sm bg-white ml-3 mb-3 p-4">
        <img className="w-80 h-100" src={imageURL} alt={name} />
        <h3 className="text-md font-bold mt-3">{name}</h3>
        <p className="text-sm">Address : {address}</p>
        <p className="text-sm font-semibold">Rating: {rating}</p>
      </li>
    </Link>
  );
};

export default RestaurantCard;
