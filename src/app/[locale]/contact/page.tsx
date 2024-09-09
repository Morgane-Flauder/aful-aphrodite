import React from "react";

import { getContactPage } from "@/sanity/queries/getContactPage";
import ContactCard from "@/src/components/data-display/ContactCard";
import ErrorPage from "@/src/components/ui/ErrorPage";
import LoadingError from "@/src/components/ui/LoadingError";
import Page from "@/src/components/ui/Page";
import CustomPortableText from "@/src/components/ui/portable-text/CustomPortableText";

export default async function ContactPage() {
  const { data: contactPage, errors } = await getContactPage();

  if (errors || !contactPage) {
    return (
      <ErrorPage>
        <LoadingError />
      </ErrorPage>
    );
  }

  return (
    <Page title={contactPage.title}>
      <div className="flex flex-col gap-4 lg:flex-row">
        {contactPage.contactInfos.map((contactInfo, index) => (
          <ContactCard
            key={`${contactInfo.contactType}-${index}`}
            type={contactInfo.contactType}
            description={contactInfo.content}
          />
        ))}
      </div>
      {contactPage.blockContent && (
        <CustomPortableText blockContent={contactPage.blockContent} />
      )}
    </Page>
  );
}
