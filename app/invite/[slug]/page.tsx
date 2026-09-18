import { GuestInvitationExperience } from "@/components/guest-invitation";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "adibsyahmi-hajar" }, { slug: "aiman-farah" }];
}

export default function GuestInvitationPage() {
  return <GuestInvitationExperience />;
}
