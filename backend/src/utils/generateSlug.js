import slugify from "slugify";

const generateSlug = (text) => {
  if (!text || typeof text !== "string") {
    throw new Error("Valid text is required to generate slug");
  }

  return slugify(text, {
    lower: true,
    strict: true,
    trim: true,
  });
};

export default generateSlug;