import icon from "react-icons/lib/md/list";

export default {
  name: "customList",
  title: "Custom Lists of Projects",
  description: "Create a selection for a filter (wip)",
  type: "document",
  icon,
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      description: "The title of this collection (eg 'Motion Archive')",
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
      name: "projectList",
      title: "Add, delete or reorder",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "project" }],
          description: "Only published projects will be listed",
          options: {
            filter: "published == true",
          },
        },
      ],
      validation: (Rule) => Rule.unique(),
    },
  ],
  preview: {
    select: { media: "icon", title: "title" },
  },
};
