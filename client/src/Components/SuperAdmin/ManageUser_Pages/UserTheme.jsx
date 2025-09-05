import React, { useContext, useState, useEffect } from "react";
import "./styles/UserTheme.scss";
import Template1 from "../../../assets/Template_Image/1.png";
import Template2 from "../../../assets/Template_Image/2.png";
import Template3 from "../../../assets/Template_Image/3.png";
import Template4 from "../../../assets/Template_Image/4.png";
import Template5 from "../../../assets/Template_Image/5.png";
import Template6 from "../../../assets/Template_Image/6.png";
import Template7 from "../../../assets/Template_Image/7.png";
import Template8 from "../../../assets/Template_Image/8.png";
import Template9 from "../../../assets/Template_Image/9.png";
import Template10 from "../../../assets/Template_Image/10.png";
import Template11 from "../../../assets/Template_Image/11.png";
import Template12 from "../../../assets/Template_Image/12.png";
import { AppContext } from "../../../../Context/Global_Context";
import toast from "react-hot-toast";
import selected_gif from "../../../assets/emojii/vcard_selected.gif";
import touch_gif from "../../../assets/emojii/touch.gif";
import { useFormik } from "formik";
import axios from "axios";
import { RxUpdate } from "react-icons/rx";
import { FaRegSave } from "react-icons/fa";
import categoryIcon from "../../../assets/emojii/category.png";
import Lottie from "lottie-react";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";

let Templates = [
  //  {
  //   id: 1,
  //   name: "Template-1",
  //   cat: "Hotel",
  //   image: Template3,
  //   note: "Place the Order to Shop Owner With Bill...",
  // },
  //  {
  //   id: 2,
  //   name: "Template-2",
  //   image: Template4,
  //   cat: "Grocery",
  //   note: "Place the Order to Shop Owner With Bill...",
  // },

  //  {
  //   id: 3,
  //   name: "Template-3",
  //   image: Template1,
  //   cat: "Hotel",
  //   note: "Directly Order Share on Whatsup...",
  // },

  //  {
  //   id: 4,
  //   name: "Template-4",
  //   cat: "Hotel",
  //   image: Template2,
  //   note: "Place the Order to Shop Owner With Bill...",
  // },
  {
    id: 5,
    name: "Template-1",
    image: Template5,
    cat: "Garment",
    note: "Place the Order to Shop Owner With Bill...",
  },
   {
    id: 6,
    name: "Template-2",
    image: Template7,
    cat: "Medical",
    note: "Place the Order to Shop Owner With Bill...",
  },
     {
    id: 7,
    name: "Template-3",
    image: Template6,
    cat: "Medical",
    note: "Place the Order to Shop Owner With Bill...",
  },
       {
    id: 8,
    name: "Template-4",
    image: Template8,
    cat: "Medical",
    note: "Place the Order to Shop Owner With Bill...",
  },
         {
    id: 9,
    name: "Template-6",
    image: Template9,
    cat: "Medical",
    note: "Place the Order to Shop Owner With Bill...",
  },
           {
    id: 10,
    name: "Template-6",
    image: Template10,
    cat: "Medical",
    note: "Place the Order to Shop Owner With Bill...",
  },
             {
    id: 11,
    name: "Template-7",
    image: Template11,
    cat: "Medical",
    note: "Place the Order to Shop Owner With Bill...",
  },
               {
    id: 12,
    name: "Template-8",
    image: Template12,
    cat: "Medical",
    note: "Place the Order to Shop Owner With Bill...",
  },
];

const UserTheme = ({items,category,shop,theme}) => {
    let[SelectedTemplate, setSelectedTemplate]=useState(theme[0]?.SelectedTemplate)
  let [savedTemplate, setSavedTemplate] = useState(null);


  console.log(theme)

  return (
    <>
      <div className="usertheme_container">

        {items?.data?.length <= 0 ? 
             <div className="no_category_content">
                <div className="icon">
                  <Lottie
                    animationData={nodataAnime}
                    background="transparent"
                    speed="1"
                    style={
                      window.innerWidth > 776
                        ? { width: "20%" }
                        : { width: "50%" }
                    }
                    loop
                    autoplay
                  ></Lottie>
                </div>
                <div className="note">
                  <p>
                    <span>
                      Store Items <MdOutlineProductionQuantityLimits className="text-gray-800 text-2xl"/> Not
                      Found!
                    </span>{" "}
                    Please Create Items in Products/Items Section....{" "}
                    <Link
                      to={"/client/My-Items"}
                      className="text-sm text-blue-700 flex gap-1 place-items-center"
                    >
                      <FaArrowLeft /> Create Items
                    </Link>{" "}
                  </p>
                </div>
              </div>
        : <>
        
             <div className="row_one">
          {SelectedTemplate == null ? (
            <h6>
              Not yet selected their Template <sup>*</sup>
            </h6>
          ) : (
            <h6>
              Selected {SelectedTemplate}
              <sup>st</sup> Menu Template <sup>*</sup>
            </h6>
          )}

     
        </div>

        <div className="Template_image_session">
          {Templates.map((data, index) => {
            return (
              <>
                <div
                  className={`template ${
                    data.id === SelectedTemplate && savedTemplate == null
                      ? "selected_temp"
                      : ""
                  }`}
                  key={index}
           
                >
                  {data.id === SelectedTemplate && savedTemplate == null ? (
                    <div className="selected_gif">
                      <img src={selected_gif} alt="selected" />
                    </div>
                  ) : (
                    ""
                  )}
                  {data.id === 1 && SelectedTemplate === null ? (
                    <div className="touch_hand">
                      <img src={touch_gif} alt="touch" />
                    </div>
                  ) : (
                    ""
                  )}
                  <div className="title">
                    <h4>{data?.name}</h4>
                  </div>
                  <div className="image">
                    <img src={data?.image} alt="image" />
                  </div>
                </div>
              </>
            );
          })}
        </div>
        </>}
   
      </div>
    </>
  );
};

export default UserTheme;
