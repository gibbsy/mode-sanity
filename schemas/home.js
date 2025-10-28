import icon from "react-icons/lib/md/web";

const fieldsetOptions = {
  collapsible: true,
  collapsed: false,
};

export default {
  name: "home",
  title: "Site home content",
  description: "Edit the main copy elements here",
  type: "document",
  icon,
  fieldsets: [
    {
      name: "showreel",
      title: "Showreel info",
      options: fieldsetOptions,
    },
    {
      name: "about",
      title: "About content",
      options: fieldsetOptions,
    },
  ],
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      description: "The main site header.",
      fieldset: "showreel",
      // validation: (Rule) => Rule.required(),
    },
    {
      name: "vimeo",
      title: "Vimeo ID",
      type: "string",
      description: "The vimeo ID for the video.",
      fieldset: "showreel",
      // validation: (Rule) => Rule.required(),
    },
    {
      title: "Page intro",
      name: "intro",
      type: "text",
      description: "Big intro text.",
      fieldset: "about",
      validation: (Rule) => Rule.required(),
    },
    {
      title: "About text",
      name: "about",
      type: "blockContent",
      description: "The rest of the info.",
      fieldset: "about",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "portrait",
      type: "image",
      title: "Portrait Image",
      options: {
        hotspot: true,
      },
    },
    {
      title: "Contact text",
      name: "contact",
      type: "blockContent",
      description: "Contact message.",
      fieldset: "about",
      validation: (Rule) => Rule.required(),
    },
  ],
};
