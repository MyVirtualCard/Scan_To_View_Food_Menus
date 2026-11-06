// import React, { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App.jsx";
// import { BrowserRouter } from "react-router-dom";
// import { AppContextProvider } from "../Context/Global_Context.jsx";
// import { HelmetProvider } from "react-helmet-async";
// import "react-quill-new/dist/quill.snow.css";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { SocketProvider } from "../Context/Socket_Context.jsx";
// import { domAnimation, LazyMotion } from "framer-motion";
// createRoot(document.getElementById("root")).render(
//   <BrowserRouter>
//     <SocketProvider>
//       <AppContextProvider>
//         <HelmetProvider>
//           <LazyMotion features={domAnimation}>
//             <App />
//           </LazyMotion>
//         </HelmetProvider>
//       </AppContextProvider>
//     </SocketProvider>
//   </BrowserRouter>,
// );

import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

import { AppContextProvider } from "../Context/Global_Context.jsx";
import { SocketProvider } from "../Context/Socket_Context.jsx";

import { HelmetProvider } from "react-helmet-async";
import { LazyMotion, domAnimation } from "framer-motion";

import "react-quill-new/dist/quill.snow.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <SocketProvider>
        <AppContextProvider>
          <HelmetProvider>
            <LazyMotion features={domAnimation}>
              <App />
            </LazyMotion>
          </HelmetProvider>
        </AppContextProvider>
      </SocketProvider>
    </BrowserRouter>
  </StrictMode>,
);
