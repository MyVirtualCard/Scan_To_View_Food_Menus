import React, { useContext, useState, useEffect } from "react";
import "./styles/Template.scss";
import Template1 from "../../../assets/Template_Image/NewDesign1.png";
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
import { Link, useNavigate } from "react-router-dom";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";

let Templates = [
   {
    id: 1,
    name: "Template-1",
    cat: "Hotel",
    image: Template1,
    note: "Place the Order to Shop Owner With Bill...",
  },
];

const Template = () => {
  let navigate=useNavigate()
  let { SelectedTemplate, setSelectedTemplate, backendUrl, shop, items } =
    useContext(AppContext);
  let [TemplateAdded, setTemplateAdded] = useState(0);

  async function fetchCurrentTemplate() {
    try {
      const res = await axios.get(
        `${backendUrl}/api/menu_template/${shop[0]?.shopUsername}`,
        { withCredentials: true }
      );

      const template = res.data?.data;

      if (!template) {
        setTemplateAdded(false); // no template found
        setSelectedTemplate(null);
      } else {
        setTemplateAdded(true); // template exists
        setSelectedTemplate(template?.SelectedTemplate);
        
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch template");
      console.error(error);
    }
  }

  useEffect(() => {
    fetchCurrentTemplate();
  }, [TemplateAdded]);

  let handShow = () => {
    // Set up the interval to increment the count every second
    const interval = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);

    // Clear the interval after 10 seconds
    const timeout = setTimeout(() => {
      clearInterval(interval);
    }, 3000); // 5 seconds

    // Cleanup function: clear interval and timeout on component unmount
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  };
  let [Count, setCount] = useState(0);
  let [savedTemplate, setSavedTemplate] = useState(null);

  function handle_Template_Selection(getCurrentId) {
    setSelectedTemplate(
      getCurrentId === SelectedTemplate ? null : getCurrentId
    );
    setCount(0);
    if (getCurrentId === SelectedTemplate) {
      toast.error("Select Your VCard Template!");
      setCount(3);
    } else if (SelectedTemplate != savedTemplate && savedTemplate != null) {
      setCount(3);
      toast.error("Already VCard Selected!");
    } else {
      // toast.success("VCard Selected!");
      handShow();
    }
  }
  let formik = useFormik({
    initialValues: {
      shopUsername: shop[0]?.shopUsername,
      SelectedTemplate: null,
    },
    validateOnChange: false,
    validateOnBlur: false,
    // validate:BasicDetailValidate,

    onSubmit: async (values) => {
      const toastId = toast.loading("Creating...");
      // setFormSubmitLoader(true);
      values.SelectedTemplate = SelectedTemplate;
      values.shopUsername = shop[0]?.shopUsername;

      await axios
        .post(
          `${backendUrl}/api/menu_template/${shop[0]?.shopUsername}`,
          values,
          {
            withCredentials: true,
          }
        )
        .then((res) => {
          console.log(res);
          toast.dismiss(toastId);
          toast.success(res.data.message);
          setCount(3);
          navigate('/client/My-Orders')

        })
        .catch((error) => {
          toast.dismiss(toastId);
          toast.error(error.response.data.message);
        });
    },
  });
  async function handleTemplateUpdate() {
    setCount(3);
    let data = {
      shopUsername: shop[0]?.shopUsername,
      SelectedTemplate: SelectedTemplate,
    };
    const toastId = toast.loading("Updating...");
    axios
      .put(
        `${backendUrl}/api/menu_template/update_with_URL/${shop[0].shopUsername}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      )
      .then((res) => {
        toast.dismiss(toastId);
        toast.success(res.data.message);
        setCount(3);
      })
      .catch((error) => {
        toast.dismiss(toastId);
        toast.error(error.response.data.message);
      });
  }

  return (
    <>
      <div className="template_container">
        {shop.length <= 0 ? (
          <div className="no_category_content">
            <div className="icon">
              <Lottie
                animationData={nodataAnime}
                background="transparent"
                speed="1"
                style={
                  window.innerWidth > 776 ? { width: "20%" } : { width: "50%" }
                }
                loop
                autoplay
              ></Lottie>
            </div>
            <div className="note">
              <p>
                <span>
                  Store {" "}
                  <MdOutlineProductionQuantityLimits className="text-gray-800 text-2xl" />{" "}
                  Not Found!
                </span>{" "}
                Please Create Store in My Store Section....{" "}
                <Link
                  to={"/client/My-Items"}
                  className="text-sm text-blue-700 flex gap-1 place-items-center"
                >
                  <FaArrowLeft /> Create Items
                </Link>{" "}
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="row_one">
              {SelectedTemplate == null ? (
                <h6>
                  Select Your Menu Template <sup>*</sup>
                </h6>
              ) : (
                <h6>
                  Selected {SelectedTemplate}
                  <sup>st</sup> Menu Template <sup>*</sup>
                </h6>
              )}

              {!TemplateAdded ? (
                <button onClick={formik.handleSubmit} type="submit" className="flex items-center justify-center gap-2 w-auto sm:w-auto bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2.5 rounded-sm font-medium shadow-md hover:shadow-lg hover:from-green-700 hover:to-green-400 transition-all duration-300 active:scale-[0.98]">
                  Save Design <FaRegSave />
                </button>
              ) : (
                <button type="submit" onClick={handleTemplateUpdate} className="flex items-center justify-center gap-2 w-auto sm:w-auto bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2.5 rounded-sm font-medium shadow-md hover:shadow-lg hover:from-green-700 hover:to-green-400 transition-all duration-300 active:scale-[0.98]">
                  Update Design <RxUpdate />
                  {Count != 3 && (
                    <div className="touch_hand">
                      <img src={touch_gif} alt="hand" />
                    </div>
                  )}
                </button>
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
                      onClick={() => handle_Template_Selection(data.id)}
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
          </>
        )}
      </div>
    </>
  );
};

export default Template;
