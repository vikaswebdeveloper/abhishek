import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import BigCardLeft from "../components/BigCardLeft";

const CourseDetail = () => {
  const location = useLocation();
  const data = location.state;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return <BigCardLeft image={data.image} name={data.name} desc={data.desc} />;
};

export default CourseDetail;
