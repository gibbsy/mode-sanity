/// Wrapper for text block
export default {
  name: "textContent",
  title: "Text Block",
  type: "object",
  fields: [
    {
      title: "Header",
      name: "header",
      type: "text",
    },
    {
      title: "Subhead",
      name: "subhead",
      type: "text",
    },
    {
      title: "Text content",
      name: "textContent",
      type: "blockContent",
    },
  ],
  preview: {
    select: {
      title: "header",
      subtitle: "subhead",
    },
    prepare(selection) {
      const { subtitle } = selection;
      return {
        title: "Text content",
        subtitle: subtitle,
      };
    },
  },
};
