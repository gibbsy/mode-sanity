export default {
  name: "imageGallery",
  title: "Image Gallery",
  type: "object",
  fields: [
    {
      title: "title",
      name: "title",
      type: "string",
    },
    {
      name: "images",
      type: "array",
      title: "Images",
      of: [
        {
          name: "contentImages",
          type: "contentImage",
          title: "Content Image",
        },
      ],
      options: {
        layout: "grid",
      },
    },
  ],
  preview: {
    select: {
      title: "title",
    },
  },
};
