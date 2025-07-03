import mongoose from "mongoose";

let ShopSchema = new mongoose.Schema({});

let UserShema = new mongoose.Schema(
  {
    firstname: {
      type: String,
      required: [true, "Please add your firstName"],
    },
    lastname: {
      type: String,
      required: [true, "Please add your lastName"],
    },
    email: {
      type: String,
      required: [true, "Please add the user Email Address"],
      unique: [true, "Email Address already exists!"],
    },
    mobilenumber: {
      type: Number,
      required: [true, "Please add the user Mobile Number"],
      unique: [true, "Mobile Number already exists!"],
    },
    password: {
      type: String,
      required: [true, "Please add the user password"],
    },
     isVerified: {
    type: Boolean,
    default: false,
  },
  },
  { timestamps: true }
);

let UserModel = mongoose.model("User", UserShema);
export default UserModel;
