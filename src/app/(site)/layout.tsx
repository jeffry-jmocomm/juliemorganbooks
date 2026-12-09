import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConsentManager from "@/components/ConsentManager";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col pt-[72px]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Cookie consent. All non-essential scripts (including MailerLite) load
          only through this manager, after the visitor opts in. See src/lib/trackers.ts */}
      <ConsentManager />
    </div>
  );
}
