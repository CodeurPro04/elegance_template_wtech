import React from "react";
import { Star } from "lucide-react";

const RatingStars = ({ rating }) => {
  return (
    <>
      {Array.from({ length: 5 }, (_, i) => (
        <Star 
          key={i} 
          size={16} 
          className={i < rating ? "text-yellow-400 fill-current" : "text-gray-300"} 
        />
      ))}
    </>
  );
};

export default RatingStars;