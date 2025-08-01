import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema({
  enquiryId: {
    type: String,
    required: true,
  },
  enquiryMethod: {
    type: String,
  },
  fullname: {
    type: String,
  },
  street: {
    type: String,
  },
  mobilenumber: {
    type: String,
  },
  state:{
    type:String
  },
  pin:{
    type:String
  },
  shopUsername: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
  logo: {
    type: String,
    default: "",
  },
  date: {
    type: String,
    default: "",
  },
  time: {
    type: String,
    default: "",
  },
});

export default mongoose.model("Enquiries", enquirySchema);
