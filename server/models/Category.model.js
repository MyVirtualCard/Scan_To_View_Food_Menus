import mongoose from 'mongoose';


const CategorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
  shopUsername: { type: String, required: true }, // For easy filtering
  categoryName:{
    type:String,
    required:true,
    unique:true
  },
  availableDays:{
      type:Array,
    required:true
  },
  startTime:{
      type:String,
    required:true
  }
,
endTime:{
  type:String,
    required:true
},
showCategory:{
    type:Boolean,
    default:true
},
 image: {
    url: {
      type: String,
      required: true
    },
    public_id: {
      type: String,
      required: true
    }
  },
},{timestamps:true});


let CategoryModel=mongoose.model('Category',CategorySchema);


export default CategoryModel;