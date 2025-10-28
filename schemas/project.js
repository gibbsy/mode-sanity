import icon from "react-icons/lib/md/web";

export default {
  name: "project",
  title: "All Projects",
  type: "document",
  icon,
  fields: [
    {
      name: "title",
      title: "Project Title",
      type: "string",
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 100,
      },
    },
    {
      name: "published",
      title: "Published",
      type: "boolean",
    },
    {
      name: "featuredMobile",
      title: "Featured on mobile",
      type: "boolean",
    },
    /*     {
      name: "featured",
      title: "Featured",
      description: "Display on homepage?",
      type: "boolean",
    },
    {
      name: "compilation",
      title: "Compilation",
      description: "Mulitple projects grouped into one",
      type: "boolean",
    }, */
    {
      name: "projectCategories",
      title: "Project Categories",
      type: "array",
      of: [{ type: "projectCategory" }],
    },

    {
      name: "thumbnail",
      title: "Thumbnail Image",
      description: "Appears on homepage",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "brand",
      title: "Brand/Client",
      description: "Brief summary may appear on the home page",
      type: "string",
    },
    {
      name: "summary",
      title: "Project Summary",
      description: "Brief summary may appear on the home page",
      type: "string",
    },
    {
      name: "heroImage",
      title: "Hero Image",
      description: "Hero image for the project detail page",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "liveUrl",
      title: "Live URL",
      type: "url",
    },
    {
      name: "overview",
      title: "Project Overview",
      description: "intro on the project page",
      type: "blockContent",
    },
    {
      name: "projectContent",
      title: "Project Content",
      type: "projectContent",
    },
    /* {
      name: "content",
      title: "Content",
      type: "array",
      of: [
        { type: "contentImage", name: "contentImage", title: "Image" },
        { type: "imageGallery", name: "imageGallery", title: "Image Gallery" },
        { type: "video", name: "video", title: "Video" },
        { type: "textContent", name: "textContent", title: "Text Content" },
      ],
    }, */
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "brand",
      media: "thumbnail",
    },
  },
};
