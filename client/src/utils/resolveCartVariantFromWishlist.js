export const resolveCartVariantFromWishlist = (item, variantId) => {
  if (!variantId) return null;

  // Grocery
  if (item.variants?.length) {
    const found = item.variants.find(
      (v) => v._id.toString() === variantId.toString()
    );

    if (found) {
      return {
        type: "Grocery",
        variantId: found._id,
        label: found.label,

        price: found.offerPrice,
        originalPrice: found.price,
        discount: found.discount ?? 0,

        stock: found.stock,
        sku: found.sku,
        gst: found.gst,
        gstType: found.gstType,

        ImageType: found.ImageType,
        ImageAddress: found.ImageAddress ?? [],
        images: found.images ?? [],
      };
    }
  }

  // Clothing
  if (item.sizes?.length) {
    const found = item.sizes.find(
      (v) => v._id.toString() === variantId.toString()
    );

    if (found) {
      return {
        type: "Clothing",
        variantId: found._id,
        label: found.size,

        price: found.offerPrice,
        originalPrice: found.price,
        discount: found.discount ?? 0,

        stock: found.stock,
        sku: found.sku,
        gst: found.gst,
        gstType: found.gstType,

        ImageType: found.ImageType,
        ImageAddress: found.ImageAddress ?? [],
        images: found.images ?? [],
      };
    }
  }

  // Footwear
  if (item.footwearVariants?.length) {
    for (const sizeGroup of item.footwearVariants) {
      const found = sizeGroup.colors?.find(
        (c) => c._id.toString() === variantId.toString()
      );

      if (found) {
        return {
          type: "Footwear",

          sizeId: sizeGroup._id,
          colorId: found._id,

          size: sizeGroup.size,
          colorName: found.colorName,
          colorCode: found.colorCode,

          label: `${sizeGroup.size} / ${found.colorName}`,

          price: found.offerPrice,
          originalPrice: found.price,
          discount: found.discount ?? 0,

          stock: found.stock,
          sku: found.sku,
          barcode: found.barcode,

          gst: found.gst,
          gstType: found.gstType,

          ImageType: found.ImageType,
          ImageAddress: found.ImageAddress ?? [],
          images: found.images ?? [],
        };
      }
    }
  }

  return null;
};