"use client";

import { Atom, Coffee, FileBracesCorner, Hexagon } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutSection() {
    return (
        <div className="grid grid-cols-3 justify-between w-full mt-20 gap-20 ml-30 mr-30">
            <motion.div className="relative flex flex-col rounded-lg p-10 bg-background shadow-xl w-full"
                initial={{}}
                whileInView={{}}
                transition={{ duration: 20, ease: "easeInOut" }}
                ><svg
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                >
                    <motion.rect
                        x="0"
                        y="0"
                        z='0'
                        width="100%"
                        height="100%"
                        rx="8"
                        ry="8"
                        fill="none"
                        stroke="var(--gold)"
                        strokeWidth={2}
                        pathLength={1}
                        strokeDasharray="0.25 0.75"
                        vectorEffect="non-scaling-stroke"
                        animate={{ strokeDashoffset: [0, -1] }}
                        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
                    />
                </svg>

                <h2 className="text-4xl font-bold body-font">Sobre mim</h2>
                <p className="w-90 mt-5">Sou um programador fullstack com experiência em desenvolvimentos de aplicações web completas, com backend utilizando padrões modernos de desenvolvimento. Sempre buscando novos conhecimentos e maneiras de melhorar minhas habilidades.</p>
            </motion.div>
            <motion.div className="relative flex flex-col rounded-lg p-10 bg-background shadow-xl w-full"
                initial={{}}
                whileInView={{}}
                transition={{ duration: 20, ease: "easeInOut" }}
                ><svg
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                >
                    <motion.rect
                        x="0"
                        y="0"
                        z='0'
                        width="100%"
                        height="100%"
                        rx="8"
                        ry="8"
                        fill="none"
                        stroke="var(--gold)"
                        strokeWidth={2}
                        pathLength={1}
                        strokeDasharray="0.25 0.75"
                        vectorEffect="non-scaling-stroke"
                        animate={{ strokeDashoffset: [0, -1] }}
                        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
                    />
                </svg>
                    <h2 className="text-4xl font-bold body-font">Objetivo</h2>
                    <p className="w-90 mt-5">Meu objetivo é contribuir para projetos inovadores e desafiadores, utilizando minhas habilidades em programação para criar soluções eficientes e escaláveis, sempre extraindo o máximo de conhecimento de cada oportunidade</p>
                    
                </motion.div>


                <motion.div className="relative flex flex-col rounded-lg p-10 bg-background shadow-xl w-full"
                initial={{}}
                whileInView={{}}
                transition={{ duration: 20, ease: "easeInOut" }}
                ><svg
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                >
                    <motion.rect
                        x="0"
                        y="0"
                        z='0'
                        width="100%"
                        height="100%"
                        rx="8"
                        ry="8"
                        fill="none"
                        stroke="var(--gold)"
                        strokeWidth={2}
                        pathLength={1}
                        strokeDasharray="0.25 0.75"
                        vectorEffect="non-scaling-stroke"
                        animate={{ strokeDashoffset: [0, -1] }}
                        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
                    />
                </svg>
                <h2 className="text-4xl font-bold body-font">Principais stacks</h2>
                <ul className="w-60 text-xl grid grid-cols-2 gap-1 mt-5 " >
                    <div className="grid grid-cols-2 w-15">
                        <Atom />
                        <li>React</li>
                    </div>
                    <div className="grid grid-cols-2 w-15">
                        <FileBracesCorner />
                        <li>Next.js</li>
                    </div>
                    <div className="grid grid-cols-2 w-15">
                        <Hexagon />
                        <li>Node.js</li>
                    </div>
                    <div className="grid grid-cols-2 w-15">
                        <Coffee />
                        <li>Java</li>
                    </div>
                </ul>
                </motion.div>
        </div>
    )
}