import { useEffect } from "react";
import PageContainer from "../components/common/PageContainer";
import SectionHeader from "../components/common/SectionHeader";
import Alert from "../components/ui/Alert";
import Card from "../components/ui/Card";
import { Input, TextArea } from "../components/ui/FormField";
import Button from "../components/ui/Button";
import { setDocumentMeta } from "../utils/helpers";

export default function Contact() {
  useEffect(() => {
    setDocumentMeta("Contact", "Contact the charity platform team without sharing sensitive resident details.");
  }, []);

  return (
    <main className="page-enter">
      <PageContainer className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <SectionHeader eyebrow="Contact" title="Reach the team with care" description="Use this page for donor, volunteer, or administrative questions. Keep sensitive personal details out of messages." />
          <Alert className="mt-6" title="Privacy reminder">Do not include resident names, medical records, or precise private locations in contact messages.</Alert>
        </div>
        <Card as="form" className="space-y-4">
          <Input id="contact_name" label="Name" />
          <Input id="contact_email" label="Email" type="email" />
          <TextArea id="contact_message" label="Message" helper="This demo form is ready for wiring to a secure backend endpoint." />
          <Button type="button">Prepare message</Button>
        </Card>
      </PageContainer>
    </main>
  );
}
