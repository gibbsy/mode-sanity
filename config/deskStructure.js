import S from "@sanity/desk-tool/structure-builder";

export default () =>
  S.list()
    .title("Mode Studio Portfolio")
    .items([
      /* ...S.documentTypeListItems().filter(
        (listItem) => !["projectList"].includes(listItem.getId())
      ), */
      S.listItem()
        .title("About")
        .child(S.editor().schemaType("home").documentId("home").title("Edit the text content of the site")),
      S.documentTypeListItem("project"),
      S.listItem()
        .title("Featured Projects")
        .child(S.editor().schemaType("featuredProjects").documentId("featuredProjects")),
      S.documentTypeListItem("customList"),
    ]);
