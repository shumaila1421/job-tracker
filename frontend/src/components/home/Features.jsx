import { Bell, FolderOpen, ListChecks } from "lucide-react";
import Cards from "./Cards";

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 pb-20"
    >
      <h2 className="mb-8 text-center text-2xl font-semibold">
        Everything you need to stay on top
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        <Cards
          icon={FolderOpen}
          title="Save in one place"
          text="Keep all your job applications together instead of scattered across notes and emails."
        />
        <Cards
          icon={ListChecks}
          title="Track the status"
          text="Mark each application as Applied, Interview, Offer or Rejected and see your progress at a glance."
        />
        <Cards
          icon={Bell}
          title="Never miss a follow-up"
          text="Know which applications are still waiting for a reply and follow up at the right time."
        />
      </div>
    </section>
  );
}
