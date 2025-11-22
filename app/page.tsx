import { prisma } from "@/lib/prisma";
import CreateLinkForm from "@/components/CreateLinkForm";
import LinkList from "@/components/LinkList";

export const dynamic = "force-dynamic";

export default async function Home() {
  const links = await prisma.link.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl sm:text-6xl font-extrabold text-text-main tracking-tight mb-4">
          Short links, <br className="hidden sm:block" />
          <span className="text-primary-color">big impact.</span>
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
          An open-source link management tool for creating, sharing, and tracking short URLs.
        </p>
      </div>

      <CreateLinkForm />

      <div className="mt-24">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-text-main">Recent Links</h3>
          <div className="text-sm font-medium text-text-secondary">
            {links.length} link{links.length !== 1 ? "s" : ""}
          </div>
        </div>
        <LinkList links={links} />
      </div>
    </div>
  );
}
