import "./App.css";
import Navbar from "./component/navbar";
import Banner from "./component/banner";
import CourseCard from "./component/coursecard";
import AIBanner from "./component/AIBanner";
import Degrees from "./component/degree";
import Footer from "./component/footer";

function App() {
  return (
    <>
      <Navbar />
      <Banner />
      <CourseCard />
      <AIBanner />
      <Degrees />
      <Footer />  
    </>
  );
}

export default App;
