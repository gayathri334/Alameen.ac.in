import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import CampusGallery from "@/components/sections/CampusGallery";
import StatsSection from "@/components/sections/StatsSection";
import DepartmentsSection from "@/components/sections/DepartmentsSection";
import PlacementShowcase from "@/components/sections/PlacementShowcase";
import NoticeBoard from "@/components/sections/NoticeBoard";
import CampusLife from "@/components/sections/CampusLife";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/ui/LoadingScreen";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import AdmissionPopupModal from "@/components/modals/AdmissionPopupModal";

export const metadata = {
  title: "AEC | Erode's Premier Autonomous Engineering College",
  description:
    "Al-Ameen Engineering College (AEC), Erode — NAAC 'A' Grade Autonomous Institution affiliated to Anna University, Chennai and approved by AICTE. Offering B.E., B.Tech, M.E., & MBA programs.",
};

export default function Home() {
  return (
    <SmoothScroll>
      <LoadingScreen />
      <AdmissionPopupModal />
      <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-sky-500 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <CampusGallery />
          <StatsSection />
          <DepartmentsSection />
          <PlacementShowcase />
          <NoticeBoard />
          <CampusLife />
          <TestimonialsSection />
        </main>
        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}

