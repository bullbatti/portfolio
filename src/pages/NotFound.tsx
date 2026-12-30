import lightImage from "@/assets/not-found/not-found-light.png";
import darkImage from "@/assets/not-found/not-found-dark.png";
import HeroSection from "@/components/common/HeroSection";

export default function NotFound() {
    return (
        <>
            <HeroSection
                id="main"
                title="Page not found"
                subtitle="Maybe this is another bug on my end."
                primaryAction={{
                    label: "Home",
                    to: "/",
                }}
                imageLight={lightImage}
                imageDark={darkImage}
                imageAlt="Me"
            />
        </>
    );
}
