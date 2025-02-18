import { Link } from "react-router-dom";

function Copyright() {
  return (
    <div className="font-medium text-gray-300">
      <p className=" ">
        All Rights Reserved | &copy; <span>{new Date().getFullYear()}</span> CoreFit
      </p>
      <p>
        Designed by{" "}
        <Link
          to="https://aswinkrishna.netlify.app/"
          target="_blank"
          className="focus text-red"
        >
          Aswin Krishna 
        </Link>
      </p>
    </div>
  );
}

export default Copyright;
