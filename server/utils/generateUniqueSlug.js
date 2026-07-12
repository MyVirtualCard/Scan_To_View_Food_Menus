import slugify from "slugify";

/**
 * Generate a unique slug for a shop
 *
 * @param {Model} Model - Mongoose Model
 * @param {ObjectId} shopId - Shop ID
 * @param {String} slug - Base slug
 * @returns {String}
 */
export const generateUniqueCategorySlug = async (
  Model,
  shopId,
  slug
) => {
  const baseSlug = slugify(slug, {
    lower: true,
    strict: true,
    trim: true,
  });

  let finalSlug = baseSlug;
  let counter = 1;

  while (
    await Model.exists({
      shopId,
      slug: finalSlug,
    })
  ) {
    finalSlug = `${baseSlug}-${counter}`;
    counter++;
  }

  return finalSlug;
};