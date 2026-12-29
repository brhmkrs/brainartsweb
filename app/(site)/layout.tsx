import { LangProvider } from "@/lib/i18n";
import BrainStage from "@/components/site/BrainStage";
import { Footer, Header } from "@/components/site/Chrome";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      <BrainStage />
      <Header />
      <main>{children}</main>
      <Footer />
    </LangProvider>
  );
}
