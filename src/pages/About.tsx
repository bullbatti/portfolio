import HeroSection from "@/components/common/HeroSection";

import aboutLightImage from '@/assets/about/about-light.webp'
import aboutDarkImage from '@/assets/about/about-dark.webp'

export default function About() {
    return (
        <>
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