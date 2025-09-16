// utils/uniqueCategoryImport.js
import mongoose from "mongoose";
import slugify from "slugify";
import CategoryModel from "../models/Category.model.js";

export async function generateUniqueCategory(shopId, baseName, batchSlugs = new Set(), batchNames = new Set()) {
  const cleanName = baseName.trim();
  const baseSlug = slugify(cleanName, { lower: true, strict: true });

  let uniqueName = cleanName;
  let uniqueSlug = baseSlug;


  const shopObjectId = new mongoose.Types.ObjectId(shopId);

let counter = 1; // start from 1

while (
  batchNames.has(uniqueName.toLowerCase()) ||
  batchSlugs.has(uniqueSlug) ||
  await CategoryModel.findOne({
    shopId: shopObjectId,
    $or: [{ categoryName: uniqueName }, { slug: uniqueSlug }],
  })
) {
  uniqueName = `${cleanName}-${counter}`;
  uniqueSlug = `${baseSlug}-${counter}`;
  counter++;
}

  // Track in current batch
  batchNames.add(uniqueName.toLowerCase());
  batchSlugs.add(uniqueSlug);
console.log(uniqueName,uniqueSlug)
  return { categoryName: uniqueName, slug: uniqueSlug };
}
