import Banner from "../Components/Banner";
import Course from "../Components/Course";
import Footer from "../Components/Footer";
import FreeBooks from "../Components/FreeBooks";
import Navebar from "../Components/Navebar";
import Signup from "../Components/Signup";

export default function HHome() {
  return (
    <>
      <div>
        <Navebar />
        <Banner />
        <FreeBooks />
        <Course />
        <Signup />
        <Footer />
      </div>
    </>
  );
}
