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

const linkClass =
    'text-sm leading-6 text-light-alpha/60 underline-offset-4 decoration-1 transition-colors duration-200 hover:text-light-base hover:underline focus-visible:text-light-base focus-visible:underline rounded-xs outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-alpha/70';

export default function LandingFooter(): JSX.Element {
    const year = new Date().getFullYear();

    return (
        <main className="max-w-270 mx-auto w-full">
            <PerspectiveCard className="w-full mb-3 pb-0! rounded-3xl!">
                <footer className="w-full pb-0">
                    <div className="rounded-3xl bg-dark-base overflow-hidden">
                        <div className="px-8 pt-14 pb-12 md:px-14 md:pt-16">
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-x-8 gap-y-12 lg:gap-x-10">
                                <div className="col-span-2 md:col-span-4 lg:col-span-4 flex flex-col gap-6">
                                    <AppLogo
                                        withText
                                        textColor="text-light-base dark:text-light-base"
                                    />
                                    <p className="text-base leading-7 text-light-alpha/60 max-w-sm">
                                        Nocturn is a live quiz platform where knowledge pays off.
                                        Compete in real-time multiplayer quizzes, collaborate on
                                        quiz creation, and win prizes from blockchain-powered prize
                                        pools.
                                    </p>
                                    <ul className="flex items-center gap-2">
                                        {socialIcons.map(({ icon: Icon, label, link }) => (
                                            <li key={label}>
                                                <a
                                                    href={link}
                                                    rel="noreferrer"
                                                    aria-label={label}
                                                    target="_blank"
                                                    className="inline-flex size-9 items-center justify-center rounded-full ring-1 ring-light-alpha/10 text-light-alpha/60 transition-colors duration-200 hover:text-light-base hover:ring-light-alpha/25 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-alpha/70"
                                                >
                                                    <Icon className="size-4" aria-hidden="true" />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {Object.entries(footerLinks).map(([heading, links]) => (
                                    <nav
                                        key={heading}
                                        aria-label={heading}
                                        className="col-span-1 lg:col-span-2 flex flex-col"
                                    >
                                        <h4 className="text-sm font-semibold leading-6 text-light-alpha mb-4">
                                            {heading}
                                        </h4>
                                        <ul className="flex flex-col gap-3">
                                            {links.map((link) => (
                                                <li key={link}>
                                                    <a href="#" className={linkClass}>
                                                        {link}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </nav>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-light-alpha/10 px-8 md:px-14 py-6">
                            <p className="text-xs leading-5 text-light-alpha/50">
                                &copy; {year} Nocturn. All rights reserved.
                            </p>
                        </div>
                    </div>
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
