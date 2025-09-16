import React from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/base/badges/badges";
import { AndroidIcon, AppleIcon, PhoneSVG } from "./icons";
import { CheckCircle } from "@untitledui/icons";

export const TempoHeroSection = () => {
    const { t } = useTranslation();

    return (
        <section className="relative overflow-hidden pt-16 md:py-24">
            <Badge color="brand" size="lg" className="mx-auto mb-6">
                {t("hero.badge")}
            </Badge>
            <div className="mx-auto flex max-w-container flex-col gap-16 px-4 md:px-8 lg:flex-row lg:items-center lg:gap-16">
                <div className="flex w-full max-w-3xl flex-1 flex-col">
                    <h1 className="text-display-md font-semibold text-primary md:text-display-lg lg:text-display-xl"> {t("hero.headline")}</h1>
                    <p className="mt-4 max-w-120 text-lg text-balance text-tertiary md:mt-6 md:text-xl">{t("hero.description")}</p>
                    
                    {/* Primary CTA Buttons */}
                    <div className="mt-8 flex flex-col gap-4 sm:flex-row md:mt-12">
                        <a
                            href="#"
                            className="inline-flex items-center justify-center rounded-lg bg-brand-primary px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary transition-colors"
                        >
                            {t("hero.accessPlatform")}
                        </a>
                        <a
                            href="https://cheebo.neuralbey.com/lost"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded-lg bg-success-primary px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-success-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-primary transition-colors"
                        >
                            {t("hero.findLostPet")}
                        </a>
                    </div>
                    
                    {/* Mobile App Download Buttons */}
                    <div className="mt-6 flex gap-3">
                        <a
                            aria-label={t("hero.downloadIos")}
                            href="https://apps.apple.com/app/cheebo-pet-finder"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-[7px] bg-black ring-1 ring-app-store-badge-border outline-focus-ring ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 transition-transform hover:scale-105"
                        >
                            <AppleIcon />
                        </a>
                        <a
                            aria-label={t("hero.downloadAndroid")}
                            href="https://play.google.com/store/apps/details?id=com.cheebo.petfinder"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-[7px] bg-black ring-1 ring-app-store-badge-border outline-focus-ring ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 transition-transform hover:scale-105"
                        >
                            <AndroidIcon />
                        </a>
                    </div>
                </div>
                <div className="relative flex h-90 w-full items-start justify-center lg:h-142 lg:max-w-144 lg:flex-1 lg:items-center">
                    <img
                        alt="Dashboard mockup showing application interface"
                        src="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp"
                        className="absolute top-0 start-24 h-128 max-w-3xl rounded-[10px] object-cover shadow-3xl ring-4 ring-screen-mockup-border max-lg:hidden dark:hidden"
                    />
                    <img
                        alt="Dashboard mockup showing application interface"
                        src="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp"
                        className="absolute top-0 start-24 h-128 max-w-3xl rounded-[10px] object-cover shadow-3xl ring-4 ring-screen-mockup-border not-dark:hidden max-lg:hidden"
                    />
                    <PhoneSVG />
                </div>
            </div>
            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-tertiary">
                <div className="flex items-center gap-2">
                    <CheckCircle className="size-4 text-success-primary" />
                    {t("hero.freeDownload")}
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle className="size-4 text-success-primary" />
                    {t("hero.crossPlatform")}
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle className="size-4 text-success-primary" />
                    {t("hero.petRecovery")}
                </div>
            </div>
        </section>
    );
};
