import { DemoUnavailableNotice } from "@/components/demo-unavailable";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <DemoUnavailableNotice />
      </div>
      {children}
    </>
  );
}
