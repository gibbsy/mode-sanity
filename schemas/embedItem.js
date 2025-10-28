export default {
  name: "embedItem",
  title: "Embed Item",
  type: "object",
  fields: [
    {
      name: "path",
      title: "Path",
      type: "string",
      description: "Enter the path to the iframe Src",
    },
    {
      name: "hideMobile",
      title: "Hide on mobile",
      description: "Individual embeds can be hidden",
      type: "boolean",
    },
    {
      name: "width",
      type: "number",
      title: "Width",
    },
    {
      name: "height",
      type: "number",
      title: "Height",
    },
    {
      name: "inlineStyles",
      type: "array",
      title: "Inline styles to apply",
      of: [{ type: "inlineStyle", name: "inlnineStyle", title: "Style item" }],
    },
  ],
  // preview: {
  //   select: { title: "name" },
  // },
};
