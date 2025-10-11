import { PlayCircle, FileText, Users, BookOpen } from "lucide-react";
import Hero from "../components/home/hero";
import CTA from "../components/home/cta";
import Features from "../components/home/features";
import WhyUs from "../components/home/why-us";

export default function Home() {
  const features = [
    {
      id: "videos",
      title: "Video Edukasi",
      description: "Video parenting 1-3 menit yang praktis dan mudah dipahami",
      icon: <PlayCircle size={20} />,
    },
    {
      id: "artikel",
      title: "Artikel Praktis",
      description: "Tips dan panduan pengasuhan anak berbasis ilmiah",
      icon: <FileText size={20} />,
    },
    {
      id: "forum",
      title: "Forum Komunitas",
      description: "Berbagi pengalaman dengan sesama orang tua",
      icon: <Users size={20} />,
    },
    {
      id: "jurnal",
      title: "Jurnal Tumbuh Kembang",
      description: "Catat dan pantau perkembangan anak Anda",
      icon: <BookOpen size={20} />,
    },
  ];

  return (
    <main>
      <Hero/>
      
      <Features/>

      <WhyUs/>

      <CTA/>
    </main>
  );
}