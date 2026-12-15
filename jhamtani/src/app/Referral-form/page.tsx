import type { Metadata } from "next";
import ReferenceFormPage from "@/components/Refrence-form/ReferenceFormPage";

export const metadata: Metadata = {
  title: "Customer Referral Programme | Jhamtani Group",
  description:
    "Refer a friend, family member, or colleague exploring a Jhamtani home or commercial space in Pune.",
};

export default function ReferenceFormRoutePage() {
  return <ReferenceFormPage />;
}
