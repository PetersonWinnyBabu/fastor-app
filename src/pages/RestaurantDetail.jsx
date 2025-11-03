import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";

import { mockRestaurants } from "../api/mockData";
import Header from "../components/Header";

const RestaurantDetail = () => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);

  const { id } = useParams();
  const restaurantData = mockRestaurants[id - 1];
  useEffect(() => {
    const drawImages = () => {
      const canvas = canvasRef.current;
      canvas.height = 300;
      canvas.width = 250;

      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      const restaurantImg = new Image();
      const logoImg = new Image();

      restaurantImg.crossOrigin = "Anonymous";
      restaurantImg.src = restaurantData.imageURL;
      logoImg.src = "/fastor-logo.png";

      logoImg.onload = () => {
        const logoSize = 100;
        const logoheight = 50;
        const logowidth = 150;
        const x = canvas.width / 2 - logoSize / 2;
        const y = canvas.height / 2 - logoSize / 2;
        ctx.drawImage(logoImg, x, y, logowidth, logoheight);
        ctx.globalCompositeOperation = "destination-atop";
      };
      restaurantImg.onload = () => {
        ctx.drawImage(restaurantImg, 0, 0, canvas.width, canvas.height);
      };
    };

    drawImages();
  }, []);

  const handleShare = async () => {
    if (!navigator.share) {
      alert("Web Share API is not supported in this browser.");
      return;
    }

    try {
      const canvas = canvasRef.current;
      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      const file = new File([blob], "Fastor-Restaurant-Pic.png", {
        type: "image/png",
      });

      await navigator.share({
        files: [file],
        title: `Check out this ${restaurantData.name} photo!`,
        text: "I superimposed the Fastor logo using the app.",
      });
    } catch (error) {
      console.error("Sharing failed:", error);
    }
  };

  return (
    <>
      <Header />
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-teal-300 gap-3">
        <canvas
          className="h-150 w-100 border-2 mb-5 shadow-2xl"
          ref={canvasRef}
        ></canvas>
        <button
          type="button"
          onClick={handleShare}
          className="pt-3 pb-3 pl-5 pr-5 border-2 rounded-3xl bg-amber-300 cursor-pointer outline-0"
        >
          Share
        </button>

        <h1 className="text-2xl font-bold">{restaurantData.name}</h1>

        <p className="text-lg text-red-600">{restaurantData.address}</p>
        <p className="text-lg font-semibold text-green-900">
          Rating: {restaurantData.rating}
        </p>
      </div>
    </>
  );
};

export default RestaurantDetail;
