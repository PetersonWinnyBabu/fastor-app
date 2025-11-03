import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { fetchRestaurants } from "../api/apiService";
import RestaurantCard from "../components/RestaurantCard";
import Header from "../components/Header";

const RestaurantList = () => {
  const [restaurantsList, setRestaurantsList] = useState([]);

  const getRestaurantData = async () => {
    const response = await fetchRestaurants();
    setRestaurantsList(response.data);
  };

  useEffect(() => {
    getRestaurantData();
  }, []);

  return (
    <>
      <Header />
      <div className="h-full w-full flex flex-col items-center justify-center bg-teal-300 ">
        <h1 className="font-bold text-3xl text-center mb-8">
          RESTAURANTS LIST
        </h1>
        <ul className="w-full h-full flex gap-3.5 justify-start items-center flex-wrap">
          {restaurantsList.map((each) => (
            <RestaurantCard key={each.id} resData={each} />
          ))}
        </ul>
      </div>
    </>
  );
};

export default RestaurantList;
