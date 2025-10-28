export default {
  name: "projectContent",
  title: "Project Content",
  type: "object",
  fields: [
    {
      name: "content",
      title: "Content",
      type: "array",
      of: [
        { type: "contentImage", name: "contentImage", title: "Image" },
        { type: "backgroundImage", name: "backgroundImage", title: "Background Image" },
        // { type: "imageGallery", name: "imageGallery", title: "Image Gallery" },
        { type: "video", name: "video", title: "Video" },
        { type: "iframeEmbed", name: "iframe", title: "Embed iFrame" },
      ],
    },
  ],
};
