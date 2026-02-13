import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import SweetWordsSection from "@/components/SweetWordsSection";
import PhotoGallery from "@/components/PhotoGallery";
import MusicPlayer from "@/components/MusicPlayer";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <FloatingHearts />
      <HeroSection />
      <SweetWordsSection />
      <PhotoGallery />
      <MusicPlayer />
      <FooterSection />
    </div>
  );
};

export default Index;
