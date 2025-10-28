export default {
  name: "video",
  title: "Video",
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
      name: "vimeoID",
      title: "Vimeo ID",
      type: "string",
    },
    {
      name: "autoplay",
      title: "Autoplay",
      type: "boolean",
    },
    {
      name: "wallpaper",
      title: "Wallpaper mode",
      description: "Video displays full width, autoplays with parallax",
      type: "boolean",
    },
    {
      name: "bgColor",
      title: "Background Color",
      type: "color",
    },
    {
      name: "overview",
      title: "Overview",
      type: "blockContent",
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "url",
    },
  },
};
