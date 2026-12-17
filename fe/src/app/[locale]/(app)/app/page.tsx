import AppShell from "@/components/layout/dashboard/appShell";
import StudioMobileTabs from "@/components/dashboard/studio/studioMobileTabs";
import StudioGrid from "@/components/dashboard/studio/studioGrid";

export default function Page() {
  return (
    <AppShell>
      <div className="bg-gradient-to-br from-gray-800 via-black to-gray-800 p-4">
        <div className="flex flex-col h-full min-h-[calc(100vh-110px)]">
          <StudioMobileTabs />
          <StudioGrid />
        </div>
      </div>
    </AppShell>
  );
}
