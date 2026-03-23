import { DonateSection } from "@/app/donate/components/donate-section";
import { site } from "@/config/site";
import { donationPresetAmountsCad } from "@/lib/data/donation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate",
  description: site.donate.description,
};

export default function DonatePage() {
  return (
    <DonateSection
      title={site.donate.title}
      description={site.donate.description}
      presetAmountsCad={donationPresetAmountsCad}
    />
  );
}
