import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Akru City handles enquiry details and optional analytics." };

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy Policy" lede="This notice explains what the Akru City website collects." />
      <article className="mx-auto max-w-3xl space-y-4 px-6 py-20 text-sm">
        <p>Enquiry forms collect the details you submit: name, country code, mobile number, and any email, city, plot size, budget, contact preference, message, plot reference and estimate you choose to include. The page address, referrer and campaign parameters present in the link are stored with that enquiry so the project team can see how you arrived.</p>
        <p>The enquiry is kept for the project team to respond. It is not sold. A customer-relationship webhook, if management has configured one, receives a copy of the same enquiry.</p>
        <p>Analytics, advertising and social pixels load only after you choose Allow on the consent banner. Reject leaves those tags off. The enquiry form still works.</p>
        <p>The price calculator runs in your browser. A downloaded cost sheet is created on your device. Your name is printed on it only if you type one.</p>
        <p>To ask about an enquiry you have sent, use the contact form. This policy should be read with the disclaimer in the footer.</p>
      </article>
    </>
  );
}
