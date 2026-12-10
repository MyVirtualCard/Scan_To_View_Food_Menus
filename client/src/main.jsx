// import React, { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";

// import App from "./App.jsx";
// import { BrowserRouter } from "react-router-dom";

// import { AppContextProvider } from "../Context/Global_Context.jsx";
// import { SocketProvider } from "../Context/Socket_Context.jsx";

// import { HelmetProvider } from "react-helmet-async";
// import { LazyMotion, domAnimation } from "framer-motion";

// import "react-quill-new/dist/quill.snow.css";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import ScrollToTop from "./ScrollToTop.jsx";

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <BrowserRouter>
//       <ScrollToTop />
//       <SocketProvider>
//         <AppContextProvider>
//           <HelmetProvider>
//             <LazyMotion features={domAnimation}>
//               <App />
//             </LazyMotion>
//           </HelmetProvider>
//         </AppContextProvider>
//       </SocketProvider>
//     </BrowserRouter>
//   </StrictMode>,
// );

import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";

import App from "./App.jsx";
import ScrollToTop from "./ScrollToTop.jsx";

import { AppContextProvider } from "../Context/Global_Context.jsx";
import { SocketProvider } from "../Context/Socket_Context.jsx";

import { HelmetProvider } from "react-helmet-async";
import { LazyMotion, domAnimation } from "framer-motion";

import "react-quill-new/dist/quill.snow.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import GA4Tracker from "./GA4Traker.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ScrollToTop />

    <SocketProvider>
      <AppContextProvider>
        <HelmetProvider>
          <LazyMotion features={domAnimation}>
            <GA4Tracker />
            <App />
          </LazyMotion>
        </HelmetProvider>
      </AppContextProvider>
    </SocketProvider>
  </BrowserRouter>,
);
