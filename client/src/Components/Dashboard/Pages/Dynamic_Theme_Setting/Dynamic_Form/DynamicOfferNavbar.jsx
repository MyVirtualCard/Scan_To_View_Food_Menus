// ⚡ Improved, Clean, Aligned, Inline-Editable UI
import React, { useRef } from "react";
import { Formik, Form, Field, FieldArray } from "formik";
import * as Yup from "yup";
import { X } from "lucide-react";

const FONT_OPTIONS = [
  "Inter",
  "Poppins",
  "Roboto",
  "Lato",
  "Montserrat",
  "Nunito",
  "Oswald",
];

const SEPARATORS = ["none", "|", "•", "→"];

const OfferNavbarBuilder = ({ onSave }) => {
  const messageRef = useRef(null);
  const highlightRef = useRef(null);

  return (
    <Formik
      initialValues={{
        message: "PONGAL OFFER : Discount up to 50%",
        highlight: "PONGAL OFFER",

        bgColor: "#000000",
        gradientBg: false,
        gradientFrom: "#000000",
        gradientTo: "#ff0000",

        textColor: "#ffffff",
        highlightColor: "#ff4d4d",

        height: 45,
        fontSize: 15,
        fontFamily: "Inter",

        isBold: false,
        isItalic: false,
        isUppercase: false,

        alignment: "center",
        paddingX: 14,

        separator: "|",
        showShadow: true,

        showClose: true,
        animation: "slide",

        rightActions: [
          {
            label: "Shop Now",
            link: "#",
            color: "#ffffff",
            bgColor: "#ff4d4d",
            borderColor: "#ffffff",
            radius: 6,
          },
        ],
      }}

      validationSchema={Yup.object({
        message: Yup.string().required("Message required"),
        highlight: Yup.string().required("Highlight required"),
        height: Yup.number().min(20).max(120),
        fontSize: Yup.number().min(10).max(40),
      })}

      onSubmit={(values) => onSave(values)}
    >
      {({ values, setFieldValue }) => {
        const previewStyle = {
          background: values.gradientBg
            ? `linear-gradient(90deg, ${values.gradientFrom}, ${values.gradientTo})`
            : values.bgColor,

          color: values.textColor,
          height: values.height,
          fontSize: values.fontSize,
          fontFamily: values.fontFamily,
          fontWeight: values.isBold ? "bold" : "normal",
          fontStyle: values.isItalic ? "italic" : "normal",
          textTransform: values.isUppercase ? "uppercase" : "none",

          display: "flex",
          alignItems: "center",
          justifyContent:
            values.alignment === "left"
              ? "flex-start"
              : values.alignment === "right"
              ? "flex-end"
              : values.alignment === "between"
              ? "space-between"
              : "center",

          paddingLeft: values.paddingX,
          paddingRight: values.paddingX,

          gap: 12,
          boxShadow: values.showShadow
            ? "0px 2px 6px rgba(0,0,0,0.25)"
            : "none",
        };

        return (
          <Form className="p-5 max-w-9xl mx-auto space-y-8">

            <h2 className="text-xl font-semibold">Offer Navbar Builder (Enhanced)</h2>

            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* LEFT */}
              <div className="space-y-5 bg-white p-5 rounded border border-gray-300">
                <h3 className="font-medium text-lg mb-2">Text & Typography</h3>

                <div>
                  <label className="label">Message</label>
                  <Field innerRef={messageRef} name="message" className="input" />
                </div>

                <div>
                  <label className="label">Highlight Text</label>
                  <Field innerRef={highlightRef} name="highlight" className="input" />
                </div>

                <div>
                  <label className="label">Font Family</label>
                  <Field as="select" name="fontFamily" className="input">
                    {FONT_OPTIONS.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Font Size</label>
                    <Field type="number" name="fontSize" className="input" />
                  </div>
                  <div>
                    <label className="label">Height</label>
                    <Field type="number" name="height" className="input" />
                  </div>
                </div>

                <div className="flex gap-4 text-sm">
                  <label className="flex gap-2 items-center">
                    <Field type="checkbox" name="isBold" /> Bold
                  </label>
                  <label className="flex gap-2 items-center">
                    <Field type="checkbox" name="isItalic" /> Italic
                  </label>
                  <label className="flex gap-2 items-center">
                    <Field type="checkbox" name="isUppercase" /> Uppercase
                  </label>
                </div>
              </div>

              {/* RIGHT */}
              <div className="space-y-5 bg-white p-5 rounded border border-gray-300">
                <h3 className="font-medium text-lg mb-2">Colors & Layout</h3>

                <label className="label">Background</label>
                <Field type="color" name="bgColor" className="color" />

                <label className="flex gap-2 items-center">
                  <Field type="checkbox" name="gradientBg" />
                  Enable Gradient
                </label>

                {values.gradientBg && (
                  <div className="flex gap-4">
                    <Field type="color" name="gradientFrom" className="color" />
                    <Field type="color" name="gradientTo" className="color" />
                  </div>
                )}

                <div>
                  <label className="label">Text Color</label>
                  <Field type="color" name="textColor" className="color" />
                </div>

                <div>
                  <label className="label">Highlight Color</label>
                  <Field type="color" name="highlightColor" className="color" />
                </div>

                <div>
                  <label className="label">Alignment</label>
                  <Field as="select" name="alignment" className="input">
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                    <option value="between">Space Between</option>
                  </Field>
                </div>

                <div>
                  <label className="label">Separator</label>
                  <Field as="select" name="separator" className="input">
                    {SEPARATORS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </Field>
                </div>

                <label className="flex gap-2 items-center">
                  <Field type="checkbox" name="showClose" /> Show Close Button
                </label>

                <label className="flex gap-2 items-center">
                  <Field type="checkbox" name="showShadow" /> Shadow
                </label>

                <div>
                  <label className="label">Animation</label>
                  <Field as="select" name="animation" className="input">
                    <option value="none">None</option>
                    <option value="fade">Fade</option>
                    <option value="slide">Slide</option>
                  </Field>
                </div>
              </div>

            </div>

            {/* ACTION BUTTON BUILDER */}
           {/* ACTION BUTTON BUILDER */}
<div className="bg-white p-6 rounded border border-gray-300">
  <h3 className="font-semibold text-lg mb-4">Right Side Buttons</h3>

  <FieldArray name="rightActions">
    {({ push, remove }) => (
      <div className="space-y-5">

        {values.rightActions.map((a, i) => (
          <div
            key={i}
            className="grid grid-cols-1 md:grid-cols-7 gap-4 p-4 rounded-md border border-gray-200 relative bg-gray-50"
          >
            {/* Label */}
            <div className="flex flex-col col-span-2">
              <label className="text-xs font-medium">Label</label>
              <Field
                name={`rightActions[${i}].label`}
                placeholder="Button Label"
                className="input"
              />
            </div>

            {/* URL */}
            <div className="flex flex-col col-span-2">
              <label className="text-xs font-medium">URL</label>
              <Field
                name={`rightActions[${i}].link`}
                placeholder="https://"
                className="input"
              />
            </div>

            {/* Background */}
            <div className="flex flex-col items-start">
              <label className="text-xs font-medium">Background</label>
              <Field
                type="color"
                name={`rightActions[${i}].bgColor`}
                className="color"
              />
            </div>

            {/* Text Color */}
            <div className="flex flex-col items-start">
              <label className="text-xs font-medium">Text Color</label>
              <Field
                type="color"
                name={`rightActions[${i}].color`}
                className="color"
              />
            </div>

            {/* Border Color */}
            <div className="flex flex-col items-start">
              <label className="text-xs font-medium">Border</label>
              <Field
                type="color"
                name={`rightActions[${i}].borderColor`}
                className="color"
              />
            </div>

            {/* Delete Button */}
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute top-10 right-2 bg-red-600 text-white w-8 h-8 rounded-full flex justify-center items-center shadow"
            >
              <X size={18} />
            </button>
          </div>
        ))}

        {/* ADD BUTTON */}
        <button
          type="button"
          onClick={() =>
            push({
              label: "",
              link: "",
              color: "#ffffff",
              bgColor: "#000000",
              borderColor: "#ffffff",
              radius: 6,
            })
          }
          className="px-4 py-2 bg-green-600 text-white rounded-full shadow-sm"
        >
          + Add Button
        </button>
      </div>
    )}
  </FieldArray>
</div>

<style>{`
  .input {
    margin-top: 4px;
    padding: 8px 10px;
    border: 1px solid #ccc;
    border-radius: 6px;
    outline: none;
    transition: 0.2s;
  }
  .input:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 1px #3b82f6;
  }
  .color {
    width: 48px;
    height: 42px;
    border-radius: 6px;
    border: 1px solid #bbb;
    cursor: pointer;
    margin-top: 4px;
  }
`}</style>


            {/* PREVIEW */}
            <div className="mt-8">
              <div className="text-sm font-medium py-2 bg-gray-100">Live Preview</div>

              <div style={previewStyle} className="rounded border relative cursor-pointer select-none">

                <span
                  onClick={() => messageRef.current?.focus()}
                  className="flex items-center gap-1 whitespace-nowrap"
                >
                  {values.message.replace(values.highlight, "")}

                  <span
                    style={{ color: values.highlightColor, fontWeight: "bold" }}
                    onClick={() => highlightRef.current?.focus()}
                  >
                    {values.highlight}
                  </span>
                </span>

                {/* Actions */}
                {values.alignment !== "left" && (
                  <div className="flex items-center gap-2">
                    {values.rightActions.map((a, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 border text-sm rounded cursor-pointer"
                        style={{
                          background: a.bgColor,
                          color: a.color,
                          borderColor: a.borderColor,
                        }}
                      >
                        {a.label}
                      </span>
                    ))}
                  </div>
                )}

                {values.showClose && (
                  <button className="absolute right-4">
                    <X size={20} color={values.textColor} />
                  </button>
                )}

              </div>
            </div>

            <div className="text-right">
              <button type="submit" className="px-6 py-2 bg-black text-white rounded">
                Save Offer Navbar
              </button>
            </div>

            <style>{`
              .input {
                width: 100%;
                padding: 8px 10px;
                border: 1px solid #d1d5db;
                border-radius: 6px;
              }
              .color {
                width: 45px;
                height: 45px;
                border-radius: 6px;
                border: 1px solid #ccc;
              }
              .label {
                font-size: 14px;
                font-weight: 500;
                display: block;
                margin-bottom: 4px;
              }
            `}</style>
          </Form>
        );
      }}
    </Formik>
  );
};

export default OfferNavbarBuilder;
