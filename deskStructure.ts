import { StructureBuilder } from "sanity/structure";

export const customStructure = (S: StructureBuilder) =>
  S.list()
    .title("Base")
    .items([
      S.listItem()
        .title("Page d'accueil")
        .child(S.document().schemaType("homePage").documentId("homePage")),
      ...S.documentTypeListItems().filter(
        (listItem) => listItem.getId() !== "homePage",
      ),
    ]);
