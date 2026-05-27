export default function Header() {
    return (
        <div>
            <main className="tela-principal w-full">
                <header className="cabecalho w-full px-10 py-6 flex justify-between items-center">

                    <div className="cabecalho-conteudo flex justify-end  w-full ">
                        <nav className="navegacao flex gap-6">
                            <a href="#sobre">Sobre</a>
                            <a href="#projetos">Projetos</a>
                            <a href="#contato">Contato</a>
                        </nav>
                    </div>
                </header>
            </main>
        </div>
    );
}