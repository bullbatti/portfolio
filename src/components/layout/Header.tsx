import { useState } from "react";
import { Menu } from "lucide-react";
import { ModeToggle } from "@/components/common/ThemeToggler";
import {
    Sheet,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/BbpSheet";
import logoLight from "@/assets/logo-light.webp";
import logoDark from "@/assets/logo-dark.webp";
import { Button } from "../ui/BbpButton";
import { buttonVariants } from "../ui/BbpButtonVariants";
import { NavLink } from 'react-router'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About me' },
  { href: '/projects', label: 'Projects' },
]

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 border-b bg-background">
            <div className="mx-auto flex h-16 max-w-4xl items-center justify-between md:justify-center px-4 gap-4">
                <NavLink to="/" className="text-lg font-semibold" onClick={() => document.getElementById('home')?.scrollIntoView()}>
                    <img
                        src={logoLight}
                        alt="Il tuo nome"
                        className="h-14 w-auto dark:hidden"
                    />
                    <img
                        src={logoDark}
                        alt="Il tuo nome"
                        className="hidden h-14 w-auto dark:block"
                    />
                </NavLink>

                <div className="flex items-center gap-3">
                    <nav className="hidden gap-3 md:flex">
                        {links.map((link) => (
                            <NavLink
                                key={link.href}
                                to={link.href}
                                className={buttonVariants({ variant: "ghost" })}
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="hidden md:block">
                        <ModeToggle />
                    </div>

                    <Sheet open={open} onOpenChange={setOpen} modal={false}>
                        <SheetTrigger
                            render={
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="md:hidden cursor-pointer"
                                    aria-label="Apri il menu"
                                />
                            }
                        >
                            <Menu />
                        </SheetTrigger>

                        <SheetContent side="top" className="h-dvh!">
                            <SheetHeader>
                                <SheetTitle />
                            </SheetHeader>
                            <nav className="flex flex-col gap-6 px-4">
                                {links.map((link, index) => (
                                    <NavLink
                                        key={link.href}
                                        to={link.href}
                                        onClick={() => setOpen(false)}
                                        style={{
                                            animationDelay: `${150 + index * 100}ms`,
                                        }}
                                        className={buttonVariants({
                                            variant: "ghost",
                                            className:
                                                "justify-start animate-in fade-in slide-in-from-right-8 duration-500 fill-mode-backwards motion-reduce:animate-none text-3xl!",
                                        })}
                                    >
                                        {link.label}
                                    </NavLink>
                                ))}
                            </nav>
                            <SheetFooter className="items-end">
                                <ModeToggle />
                            </SheetFooter>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
