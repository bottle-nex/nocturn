// Client component: `audio` is exported from a client module, so its className
// is only readable on the client side of the boundary.
'use client';
import { JSX } from 'react';
import Link from 'next/link';
import { FaGithub } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import { cn } from '@/lib/utils';
import CatRive from '../ui/Rives/CatRive';
import { audio } from '../test/LandingFooter';

const REPO_URL = 'https://github.com/bottle-nex/nocturn';

interface FooterLink {
    label: string;
    href: string;
    external?: boolean;
}

// Only list pages that exist. Add new ones here once they ship.
const footerLinks: { heading: string; links: FooterLink[] }[] = [
    {
        heading: 'Product',
        links: [
            { label: 'AI generation', href: '/resources/ai-generation' },
            { label: 'USDC prize pools', href: '/resources/usdc-integration' },
            { label: 'Premium', href: '/premium' },
        ],
    },
    {
        heading: 'Team',
        links: [
            { label: 'About', href: '/about' },
            { label: 'Founders', href: '/founders' },
            { label: 'Contributors', href: '/contributors' },
        ],
    },
    {
        heading: 'Open source',
        links: [
            { label: 'Source code', href: REPO_URL, external: true },
            { label: 'Report an issue', href: `${REPO_URL}/issues`, external: true },
        ],
    },
];

const focusRing =
    'rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-light-base/70 focus-visible:ring-offset-4 focus-visible:ring-offset-dark-base';

export default function LandingFooter(): JSX.Element {
    return (
        <footer className="w-full max-w-270 mx-auto px-3 xl:px-0 pb-3 xl:pb-6">
            <div className="@container overflow-hidden rounded-3xl bg-dark-base text-light-base">
                <div className="flex flex-col lg:flex-row lg:justify-between gap-12 px-6 sm:px-10 md:px-14 pt-12 md:pt-16">
                    <p className="max-w-sm text-2xl md:text-[28px] font-semibold leading-tight tracking-tight text-balance">
                        Live quizzes with real prize pools.{' '}
                        <span className="text-light-base/55">
                            Host one, join one, or just watch.
                        </span>
                    </p>

                    <nav
                        aria-label="Footer"
                        className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 md:gap-x-14 gap-y-10"
                    >
                        {footerLinks.map(({ heading, links }) => (
                            <div key={heading}>
                                <h2 className="text-sm text-light-base/55">{heading}</h2>
                                <ul className="mt-3 flex flex-col">
                                    {links.map((link) => (
                                        <li key={link.label}>
                                            <FooterAnchor {...link} />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>

                <div className="mt-14 md:mt-20 mx-6 sm:mx-10 md:mx-14 flex items-center justify-between text-sm text-light-base/55">
                    <span className="tabular-nums">© {new Date().getFullYear()} Nocturn</span>
                    <a
                        href={REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Nocturn on GitHub"
                        className={cn(
                            '-m-2.5 p-2.5 transition-colors duration-200 hover:text-light-base',
                            focusRing,
                        )}
                    >
                        <FaGithub className="size-5" />
                    </a>
                </div>

                <FooterWordmark />
            </div>
        </footer>
    );
}

function FooterAnchor({ label, href, external }: FooterLink): JSX.Element {
    const className = cn(
        'group inline-flex items-center gap-x-1 py-1.5 text-[15px] whitespace-nowrap',
        'text-light-base/85 transition-colors duration-200 hover:text-light-base',
        focusRing,
    );
    const text = (
        <span className="underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:decoration-light-base/50">
            {label}
        </span>
    );

    if (!external) {
        return (
            <Link href={href} className={className}>
                {text}
            </Link>
        );
    }

    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {text}
            <FiArrowUpRight
                aria-hidden
                className="size-3.5 text-light-base/55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
        </a>
    );
}

/** The name set across the full card, cut off by its bottom edge, with the cat
 * sitting on top. Sized in cqw so it keeps the same proportions at any width. */
function FooterWordmark(): JSX.Element {
    return (
        <div
            aria-hidden
            className={cn(
                'relative mt-[7cqw] -mb-[3cqw] text-center text-[17cqw] leading-[0.8] whitespace-nowrap select-none',
                audio.className,
            )}
        >
            {/* cat.riv has wide transparent padding, so the canvas is much
                bigger than the cat and must not catch clicks. */}
            <div className="pointer-events-none absolute left-[70cqw] bottom-full size-[26cqw] translate-y-[10cqw]">
                <CatRive />
            </div>
            NOCTURN
        </div>
    );
}
