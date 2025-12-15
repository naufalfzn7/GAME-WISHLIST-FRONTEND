import React, { useEffect } from "react";
import { useSelector } from "react-redux";

const Home = () => {
  const { user } = useSelector((state) => state.auth);
  useEffect(() => {
    document.title = "Home - My App";
  }, []);
  return (
    <div>
      <h1 className="text-red-600">Welcome, {user?.name || "User"}!</h1>
      <p>This is the home page.</p>
    </div>
  );
};

export default Home;
