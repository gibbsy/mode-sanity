export default {
  name: "iframeEmbed",
  title: "iFrame Embed",
  type: "object",
  description: "Embed an iframe eg an html5 banner ad",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "overview",
      title: "Overview",
      type: "blockContent",
    },
    {
      name: "hideMobile",
      title: "Hide on mobile",
      description: "Individual embeds can be hidden",
      type: "boolean",
    },
    {
      name: "classList",
      title: "Class List",
      type: "string",
    },
    {
      name: "inlineStyles",
      type: "array",
      title: "Inline styles to apply",
      of: [{ type: "inlineStyle", name: "inlnineStyle", title: "Style item" }],
    },
    {
      name: "embedItems",
      type: "array",
      title: "Items to embed",
      of: [{ type: "embedItem", name: "embedItem", title: "Embed Item" }],
    },
  ],
  preview: {
    select: {
      title: "title",
    },
  },
};
