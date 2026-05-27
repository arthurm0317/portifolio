import Avatar from "@/components/avatar";
import AvatarCard from "@/components/avatarCard";
import Header from "@/components/header";
import { CodeXml } from 'lucide-react';
import AboutSection from "@/components/about";
import Projects from "@/components/projects";
import Contacts from "@/components/contacts";

export default function Home() {
  return (
    <main className="relative min-h-screen">

      <div className="absolute inset-0 -z-10 opacity-40 pointer-events-none">
        <img
          src="/background/background.svg"
          alt=""
          className="
            w-full
            h-full
            object-cover
            scale-110
          "
        />
      </div>

      <Header />
      {/* Área do avatar e apresentação */}
      <AvatarCard/>

      <div id="sobre" className="flex justify-center align-middle w-full h-full">
        <AboutSection/>
      </div>

      <div id="projetos" className="flex justify-center align-middle w-full h-full mt-50">
        <Projects/>
      </div>

      <div id="contato" className="flex justify-center align-middle w-full h-full mt-50">
        <Contacts/>
      </div>

    </main>
  );
}