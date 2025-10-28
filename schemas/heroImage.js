export default {
  name: "heroImage",
  type: "object",
  title: "Hero Image",
  fields: [
    {
      name: "title",
      type: "string",
      title: "Title",
    },
    {
      name: "info",
      type: "string",
      title: "Info",
    },
    {
      name: "image",
      type: "image",
      title: "Image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative text",
        },
      ],
    },
  ],
};
