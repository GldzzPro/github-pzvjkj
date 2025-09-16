import { FeaturesTabsGrid } from "@/components/landing-page/features-tabs-grid";
import { FinalCta } from "@/components/landing-page/final-cta";
import { Footer } from "@/components/landing-page/footer";
import { Header } from "@/components/landing-page/header";
import { HowItWorks } from "@/components/landing-page/how-it-works";
import { MainFeature } from "@/components/landing-page/main-feature";
import { PetFinderCta } from "@/components/landing-page/pet-finder-cta";
import { ProblemSolution } from "@/components/landing-page/problem-solution";
import { Stats } from "@/components/landing-page/stats";
import { Testimonials } from "@/components/landing-page/testimonials";
import { TempoHeroSection } from "./TempoHeroSection";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

export const LandingPage = () => {
    const { i18n } = useTranslation();
    const currentLanguage = i18n.language;
    const isRTL = currentLanguage === 'ar';

    useEffect(() => {
        // Update document direction when language changes
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    }, [isRTL]);

    return (
        <div className="min-h-screen bg-primary" dir={isRTL ? 'rtl' : 'ltr'}>
            <Header />
            <TempoHeroSection />
            <Stats />
            <ProblemSolution />
            <MainFeature />
            <PetFinderCta />
            <FeaturesTabsGrid />
            <HowItWorks />
            <Testimonials />
            <FinalCta />
            <Footer />
        </div>
    );
};
