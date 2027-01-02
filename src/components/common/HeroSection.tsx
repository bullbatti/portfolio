import { Link } from "react-router";
import { buttonVariants } from "../ui/BbpButtonVariants";

type Action = { label: string } & (
    | { scrollTo: string }
    | { to: string }
    | { href: string }
);

type HeroSectionProps = {
    id?: string;
    title: string;
    subtitle: string;
    primaryAction: Action;
    secondaryAction?: Action;
    imageLight: string;
    imageDark: string;
    imageAlt: string;
};

function ActionButton({
    action,
    variant,
}: {
    action: Action;
    variant: "default" | "outline";
}) {
    const className = buttonVariants({
        variant,
        size: "lg",
        className: "cursor-pointer rounded-full px-6",
    });

    if ("scrollTo" in action) {
        return (
            <button
                type="button"
                className={className}
                onClick={() =>
                    document.getElementById(action.scrollTo)?.scrollIntoView()
                }
            >
                {action.label}
            </button>
        );
    }

    if ("to" in action) {
        return (
            <Link to={action.to} className={className}>
                {action.label}
            </Link>
        );
    }

    return (
        <a
            href={action.href}
            target="_blank"
            rel="noreferrer"
            className={className}
        >
            {action.label}
        </a>
    );
}

export default function HeroSection({
    id,
    title,
    subtitle,
    primaryAction,
    secondaryAction,
    imageLight,
    imageDark,
    imageAlt,
}: HeroSectionProps) {
    return (
        <section id={id} className="w-full px-4 pt-12 text-center md:pt-20">
            <h2 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
                {title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-balance text-muted-foreground md:text-2xl">
                {subtitle}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
                <ActionButton action={primaryAction} variant="default" />
                {secondaryAction ? (
                    <ActionButton action={secondaryAction} variant="outline" />
                ) : null}
            </div>

            <img
                src={imageLight}
                alt={imageAlt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="mx-auto mt-10 h-[50svh] w-full max-w-5xl object-contain dark:hidden"
            />
            <img
                src={imageDark}
                alt={imageAlt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="mx-auto mt-10 h-[50svh] w-full max-w-5xl object-contain hidden dark:block"
            />
        </section>
    );
}
