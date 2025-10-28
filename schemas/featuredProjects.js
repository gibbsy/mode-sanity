import icon from "react-icons/lib/md/list";

export default {
  name: "featuredProjects",
  title: "Featured projects",
  description: "Projects featured on homepage",
  type: "document",
  icon,
  fields: [
    {
      name: "featuredList",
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
    select: { title: "title" },
    prepare(selection) {
      return {
        title: "Edit the project list",
      };
    },
  },
};
