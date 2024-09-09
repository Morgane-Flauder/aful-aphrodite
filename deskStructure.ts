import { DocumentIcon } from "@sanity/icons";
import { ReferencedBy } from "sanity-plugin-document-reference-by";
import { StructureBuilder } from "sanity/structure";

export const defaultDocumentNodeResolver = (S: StructureBuilder) =>
  S.document().views([
    S.view.form(),
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    S.view.component(ReferencedBy).title("Catégorie du menu"),
  ]);

export const customStructure = (S: StructureBuilder) =>
  S.list()
    .title("Contenu")
    .items([
      S.listItem()
        .title("Page d'accueil")
        .icon(DocumentIcon)
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.listItem()
        .title("Page principale du blog")
        .icon(DocumentIcon)
        .child(S.document().schemaType("newsPage").documentId("newsPage")),
      S.listItem()
        .title("Page de coordonnées")
        .icon(DocumentIcon)
        .child(
          S.document().schemaType("contactPage").documentId("contactPage"),
        ),
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !["homePage", "newsPage", "contactPage"].includes(
            listItem.getId() ?? "",
          ),
      ),
    ]);
