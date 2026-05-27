import { CodeXml } from "lucide-react";
import Avatar from "./avatar";

export default function AvatarCard() {
    return(
        <div className="relative mt-20 h-200">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Avatar />
        </div>
        <div className="absolute right-150 top-1/3 -translate-y-1/2 z-10 text-4xl">
          <h2 className="text-2xl">Olá, eu sou <br></br><span className="press-font font-bold text-5xl mt-20"> Arthur Mota</span></h2>

          <div className="flex flex-col w-80">
            <div className="flex flex-row items-center gap-2 mt-2">
              <CodeXml className="text-(--gold)"/>
              <p className="body-font text-xl">  Desenvolvedor <span className="text-bold text-xl">Full Stack</span></p>
            </div>
            <p className="body-font text-xs">Tenho experiência em desenvolvimento de aplicações web completas e criação de sites</p>

          </div>
          <button>
            <a href="#projetos" className="press-font text-sm mt-4 px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors">Ver projetos</a>
          </button>
        </div>
      </div>
    )
}