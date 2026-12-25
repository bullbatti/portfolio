import homeImage from "@/assets/not-found.png";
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
                imageLight={homeImage}
                imageDark={homeImage}
                imageAlt="Me"
            />
        </>
    );
}
