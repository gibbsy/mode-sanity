export default {
  name: "backgroundImage",
  title: "Background image",
  type: "object",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "classList",
      title: "Class List",
      type: "string",
    },
    {
      name: "image",
      type: "image",
      title: "Image",
      description: "Background images will be set as background in a full width container",
      options: {
        hotspot: true,
      },
    },
  ],
  preview: {
    select: {
      title: "title",
      media: "image",
    },
  },
};
