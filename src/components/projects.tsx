import KintsugiCard from "./card_hover";

export default function Projects(){
    return(
        <div className=" h-full w-full flex flex-col justify-center items-center gap-10">
        <h1 className=" text-4xl font-bold body-font">Meus projetos</h1>
            <div className="flex gap-10 w-full h-full items-center justify-center   ">
                <div className="flex gap-5 h-full mt-10 justify-center">
                    <KintsugiCard title="CRM Whatsapp" imagePath="/projects_image/matoots.png" description="Sistema com integração com o Whatsapp Business" url="https://crm.matoots.com" />
                    <KintsugiCard title="Portifolio pessoal" imagePath="/projects_image/portifolio.png" description="Meu portifolio pessoal construído com estetica Kintsugi, técnica japonesa de consertar ceramica com ouro" url="https://arthur.matoots.com" />
                </div>
            </div>
        </div>
    )
}
