import MuluHeader from "@/components/mulu/MuluHeader";
import MuluHero from "@/components/mulu/MuluHero";
import StatStrip from "@/components/mulu/StatStrip";
import NewSpotlight from "@/components/mulu/NewSpotlight";
import FeatureExplorer from "@/components/mulu/FeatureExplorer";
import { Faq, FinalCta, MuluFooter, Workflow } from "@/components/mulu/WorkflowAndMore";

const Index = () => (
  <div className="mulu min-h-dvh bg-background font-inter text-foreground">
    <MuluHeader />
    <main id="main-content" tabIndex={-1}>
      <MuluHero />
      <StatStrip />
      <NewSpotlight />
      <FeatureExplorer />
      <Workflow />
      <Faq />
      <FinalCta />
    </main>
    <MuluFooter />
  </div>
);
export default Index;
