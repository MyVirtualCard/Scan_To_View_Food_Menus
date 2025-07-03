import mongoose from "mongoose";

let connectDB = async () => {
  await mongoose
    .connect(process.env.MONGODB_URI)
    .then((res) => {
      console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
      console.log("MongoDB Connection Failed!", error.message);
      process.exit(1);
    });
};

export default connectDB;

