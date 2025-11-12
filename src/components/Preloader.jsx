import React, { useEffect } from "react";

const Preloader = ({ setLoading }) => {
  useEffect(() => {
    // Hide preloader after 4 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <img
        src="https://media.giphy.com/media/xTkcEQACH24SMPxIQg/giphy.gif" // You can replace this GIF link
        alt="Loading..."
        className="w-40 h-40"
      />
    </div>
  );
};

export default Preloader;

