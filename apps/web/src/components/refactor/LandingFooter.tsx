import { FaXTwitter, FaLinkedinIn, FaGithub } from 'react-icons/fa6';
import AppLogo from '../app/AppLogo';
import PerspectiveCard from '../utility/PerspectiveCard';
import { JSX } from 'react';

const footerLinks = {
    Resources: ['Blog', 'Brand', 'FAQ', 'Help & Support', 'Community'],
    Developers: ['Documentation', 'API Reference', 'Open Source', 'Security', 'Bug Bounty'],
    About: ['Nocturn Labs', 'Careers', 'Contact', 'Press'],
    'Legal & Privacy': ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

const socialIcons = [
    { icon: FaXTwitter, label: 'X', link: 'https://x.com' },
    { icon: FaLinkedinIn, label: 'LinkedIn', link: '#' },
    { icon: FaGithub, label: 'GitHub', link: 'https://github.com/bottle-nex/nocturn' },
];

export default function LandingFooter(): JSX.Element {
    return (
        <main className="max-w-270 mx-auto w-full">
            <PerspectiveCard className="w-full mb-3 pb-0! rounded-3xl!">
                <footer className="w-full  pb-0">
                    <main className="rounded-3xl bg-dark-base pt-14 pb-0 overflow-hidden">
                        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 px-10 md:px-14">
                            <section className="lg:w-[38%] flex flex-col gap-5">
                                <AppLogo
                                    withText
                                    textColor="text-light-base dark:text-light-base"
                                />
                                <p className="text-[15px] leading-7 text-light-alpha/65 max-w-md">
                                    Nocturn is a live quiz platform where knowledge pays off.
                                    Compete in real-time multiplayer quizzes, collaborate on quiz
                                    creation, and win prizes from blockchain-powered prize pools.
                                </p>
                            </section>

                            <section className="lg:w-[62%] grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
                                {Object.entries(footerLinks).map(([heading, links]) => (
                                    <div key={heading} className="flex flex-col gap-4">
                                        <h4 className="text-[15px] font-semibold tracking-tight text-light-alpha">
                                            {heading}
                                        </h4>
                                        <ul className="flex flex-col gap-3">
                                            {links.map((link) => (
                                                <li key={link}>
                                                    <a
                                                        href="#"
                                                        className="text-[15px] leading-6 text-light-alpha/65 underline-offset-4 decoration-light-alpha/40 hover:text-light-base hover:underline focus-visible:text-light-base focus-visible:underline transition-colors duration-200 outline-none"
                                                    >
                                                        {link}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </section>
                        </div>

                        <div className="flex items-center gap-6 mt-16 mb-8 px-10 md:px-14">
                            {socialIcons.map(({ icon: Icon, label, link }) => (
                                <a
                                    key={label}
                                    href={link}
                                    rel={'noreferrer'}
                                    aria-label={label}
                                    target="_blank"
                                    className="text-light-alpha/60 hover:text-light-base focus-visible:text-light-base transition-colors duration-200 outline-none"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </main>
                </footer>
            </PerspectiveCard>
            <section className="max-w-270 mx-auto w-full space-y-2 mb-8 mt-3">
                <div className="w-[95%] mx-auto h-1.25 rounded-full bg-[linear-gradient(to_right,#4b6cb7,#7db9e8,#eab308,#ef4444,#8b5cf6,#4b6cb7)] bg-[length:200%_100%] animate-gradient-slide [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]" />
                <div className="w-[90%] mx-auto h-1.25 rounded-full bg-[linear-gradient(to_right,#4b6cb7,#7db9e8,#eab308,#ef4444,#8b5cf6,#4b6cb7)] bg-[length:200%_100%] animate-gradient-slide [animation-delay:0.3s] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] opacity-80" />
                <div className="w-[85%] mx-auto h-1.25 rounded-full bg-[linear-gradient(to_right,#4b6cb7,#7db9e8,#eab308,#ef4444,#8b5cf6,#4b6cb7)] bg-[length:200%_100%] animate-gradient-slide [animation-delay:0.6s] [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] opacity-50" />
            </section>
        </main>
    );
}
