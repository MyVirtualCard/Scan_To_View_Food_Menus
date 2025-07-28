// import React, { useEffect,useState } from "react";
// import "./LandingPage.scss";
// import Navbar from "./Navbar/Navbar";
// import { Link } from "react-router-dom";
// import { FaArrowRight } from "react-icons/fa6";
// import Lottie from "lottie-react";
// import animeImage from '../../assets/Lottie_Animation/first.json';
// import Squareboxanime from '../../assets/Lottie_Animation/squarebox_anime.json'
// import food1 from '../../assets/Lottie_Animation/food1.json'
// import food2 from '../../assets/Lottie_Animation/food2.json'
// const LandingPage = () => {

//   let foods=[food2,food1];
// const [currentIndex, setCurrentIndex] = useState(0);
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % foods.length);
//     }, 5000); // 5 seconds

//     return () => clearInterval(interval); // Cleanup on unmount
//   }, []);
//   return (
//     <>
//       <div className="landingpage_container">
//         <nav>
//           <div className="navbar">
//             <Navbar />
//           </div>
//         </nav>
//         <section className="home_section">
//           <div className="background">

//           </div>
//           <div className="square_box_anime_1">
//              <Lottie
//                     animationData={Squareboxanime}
//                     background="transparent"
//                     speed="1"
//                     style={
//                       window.innerWidth > 776
//                         ? { width: "250px" }
//                         : { width: "50%" }
//                     }
//                     loop
//                     autoplay
//                   ></Lottie>
//           </div>
//            <div className="square_box_anime_2">
//              <Lottie
//                     animationData={Squareboxanime}
//                     background="transparent"
//                     speed="1"
//                     style={
//                       window.innerWidth > 776
//                         ? { width: "200px" }
//                         : { width: "150px" }
//                     }
//                     loop
//                     autoplay
//                   ></Lottie>
//           </div>
//           <div className="circle_design1">

//           </div>
//           <div className="food1">
//              <Lottie
//                     animationData={foods[currentIndex]}
//                     background="transparent"
//                     speed="1"
//                     style={
//                       window.innerWidth > 776
//                         ? { width: "250px" }
//                         : { width: "50%" }
//                     }
//                     loop
//                     autoplay
//                   ></Lottie>
//           </div>
//           <div className="section1_content">
//           <div className="left">
//             <h2>
//               Welcome to{" "}
//               <span>
//                 <p>Z</p>AP <p>D</p>INE
//               </span>{" "}
//             </h2>
//             <h4 className="note1">Instant Food Menu Access via QR Code</h4>
//             <h4 className="note2">Contactless | Digital | Convenient</h4>
//             <p className="desc">
//               Let your customers view your restaurant’s menu in seconds by just
//               scanning a QR code – no apps, no waiting. Take orders faster,
//               safer, and smarter.
//             </p>
//             <ul>
//               <li>✅ Touchless digital menu</li>
//               <li>✅ Live updates – change prices or items anytime</li>
//               <li>✅ Integrated with online ordering and payments</li>
//               <li>✅ Boost customer satisfaction & hygiene standards</li>
//             </ul>
//             <div className="actions">
//               <div className="note">
//                 <small>🎉 Encouraging restaurants to get start Today!</small>
//               </div>
//               <Link to={'/register'}>Get Started <FaArrowRight/></Link>
//             </div>
//           </div>
//           <div className="right">
//                 <Lottie
//                     animationData={animeImage}
//                     background="transparent"
//                     speed="1"
//                     style={
//                       window.innerWidth > 776
//                         ? { width: "100%" }
//                         : { width: "50%" }
//                     }
//                     loop
//                     autoplay
//                   ></Lottie>
//           </div>
//           </div>

//         </section>
//       </div>
//     </>
//   );
// };

// export default LandingPage;

// src/pages/LandingPage.jsx
import { useEffect, useState } from "react";

const LandingPage = () => {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_APP_FRONTEND_API_URL}/home/wp-admin/setup-config.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) {
          setPageData(data[0]);
        }
      });
  }, []);

  if (!pageData) return <p>Loading...</p>;

  return (
    <div className="prose mx-auto p-4">
      <h1>{pageData.title.rendered}</h1>
      <div dangerouslySetInnerHTML={{ __html: pageData.content.rendered }} />
    </div>
  );
};

export default LandingPage;
