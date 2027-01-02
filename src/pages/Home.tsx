import HeroSection from "@/components/common/HeroSection";

// images
import homeLightImage from '@/assets/home/home-light.webp'
import homeDarkImage from '@/assets/home/home-dark.webp'
import aboutLightImage from '@/assets/about/about-light.webp'
import aboutDarkImage from '@/assets/about/about-dark.webp'

export default function Home() {
    return (
        <>
            <HeroSection
                id="main"
                title="Andrea Battista"
                subtitle="Full Stack Developer."
                primaryAction={{
                    label: "About me",
                    scrollTo: "about",
                }}
                secondaryAction={{
                    label: "Projects",
                    scrollTo: "projects",
                }}
                imageLight={homeLightImage}
                imageDark={homeDarkImage}
                imageAlt="Me"
            />

            <HeroSection
                id="about"
                title="About me"
                subtitle="Chaos, coffee & code."
                primaryAction={{
                    label: "More",
                    to: "/about",
                }}
                secondaryAction={{
                    label: "Projects",
                    scrollTo: "projects",
                }}
                imageLight={aboutLightImage}
                imageDark={aboutDarkImage}
                imageAlt="Me"
            />
        </>
    );
}
