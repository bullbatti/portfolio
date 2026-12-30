import HeroSection from "@/components/common/HeroSection";
import homeLightImage from '@/assets/home/home-light.png'
import homeDarkImage from '@/assets/home/home-dark.png'
import aboutLightImage from '@/assets/about/about-light.png'
import aboutDarkImage from '@/assets/about/about-dark.png'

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
