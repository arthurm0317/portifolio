"use client";
import { motion } from "framer-motion";
import ContactsList from "./contacts_list";


export default function Contacts() {


    return (
        <div className=" h-full w-full flex flex-col justify-center items-center gap-10">
            <h1 className=" text-4xl body-font font-bold">Contatos</h1>
            <div className="flex gap-10 flex-row mt-2" >
                <ul className="text-xl body-font flex flex-row gap-10">
                    <motion.li className="flex items-center gap-2"
                        whileHover={{
                            scale: 1,
                            color: "var(--gold)",
                            cursor: "pointer",
                        }}
                    >
                        <ContactsList icon="email" text="Email" url="mailto:arthurrmdev@gmail.com" />
                    </motion.li>
                    <motion.li className="flex items-center gap-2"
                        whileHover={{
                            scale: 1,
                            color: "var(--gold)",
                            cursor: "pointer",
                        }}
                    >
                        <ContactsList icon="linkedin" text="LinkedIn" url="https://www.linkedin.com/in/arthurrmdev/" />
                    </motion.li>
                    <motion.li className="flex items-center gap-2"
                        whileHover={{
                            scale: 1,
                            color: "var(--gold)",
                            cursor: "pointer",
                        }}
                    >
                        <ContactsList icon="github" text="GitHub" url="https://github.com/arthurm0317" />
                    </motion.li>
                    <motion.li className="flex items-center gap-2"
                        whileHover={{
                            scale: 1,
                            color: "var(--gold)",
                            cursor: "pointer",
                        }}
                    >
                        <ContactsList icon="whatsapp" text="WhatsApp" url="https://wa.link/wj4zxv" />
                    </motion.li>

                </ul>
            </div>
        </div>
    )
}