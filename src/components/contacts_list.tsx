import { EnvelopeIcon, GithubLogoIcon, LinkedinLogoIcon, WhatsappLogoIcon } from "@phosphor-icons/react";

interface props {
    icon: keyof typeof icons;
    text: string;
    url: string;
}
const icons = {
    "email": <EnvelopeIcon />,
    "linkedin": <LinkedinLogoIcon />,
    "github": <GithubLogoIcon />,
    "whatsapp":<WhatsappLogoIcon />
}
export default function ContactsList({ icon, text, url }: props) {
    const iconComponent = icons[icon];

    return (
        <div >
            <a className="flex items-center justify-center flex-row w-full gap-2" href={url} target="_blank" rel="noopener noreferrer">
                {iconComponent} {text}
            </a>
        </div>
    )
}
