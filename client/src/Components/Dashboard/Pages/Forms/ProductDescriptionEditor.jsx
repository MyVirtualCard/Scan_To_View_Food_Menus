import { useContext, useEffect, useRef } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { AppContext } from "../../../../../Context/Global_Context";
import AIGenerateButton from "./GenerateDescription";

const modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ align: [] }],
    [{ color: [] }, { background: [] }],
    ["blockquote", "code-block"],
    ["link", "image"],
    ["clean"],
  ],
  table: true,
};


const formats = [
  "header",
  "bold", "italic", "underline", "strike",
  "list",
  "align",
  "color", "background",
  "blockquote", "code-block",
  "link", "image",
];

export default function ProductDescriptionEditor({ formik }) {

    let {backendUrl}=useContext(AppContext);
      const quillRef = useRef(null);

  useEffect(() => {
    const editor = quillRef.current?.getEditor();
    if (!editor) return;

    const adjustHeight = () => {
      const editorEl = editor.root;
      editorEl.style.height = "auto"; // reset
      editorEl.style.height = editorEl.scrollHeight + "px"; // resize to fit
    };

    // Listen to input events
    editor.on("text-change", adjustHeight);
    adjustHeight(); // initial adjustment

    return () => {
      editor.off("text-change", adjustHeight);
    };
  }, []);
  return (
    <div className="form_group desc relative">
      <label className="text-gray-500 text-1xl font-medium">
        Description <small className="text-red-700 text-md">*</small>
      </label>
      <div className="relative w-full">
       <ReactQuill
  theme="snow"
  value={formik.values.description}
  onChange={(content) =>
    formik.setFieldValue("description", content)
  }
  onBlur={() => formik.setFieldTouched("description", true)}
  modules={modules}
  formats={formats}
  placeholder="Write a rich product description..."
  className="bg-white rounded border border-gray-400"
 style={{height: "250px", overflow: "hidden" }} // start height
/>

        {/* Generate button */}
        <div className="absolute bottom-2 right-4 z-10">
          {/* <ItemGenerate backendUrl={backendUrl} formik={formik} /> */}
        
<AIGenerateButton 
  backendUrl={backendUrl} 
  formik={formik} 
  fieldName="itemName" 
  apiEndpoint="generate-item-description" 
/>
        </div>
      </div>

      {formik.touched.description && formik.errors.description && (
        <p className="text-red-500 text-sm mt-1 absolute bottom-1 right-15">
          {formik.errors.description}
        </p>
      )}
    </div>
  );
}
