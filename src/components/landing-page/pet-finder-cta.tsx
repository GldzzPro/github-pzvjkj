import React from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/base/badges/badges";
import { QrCode01, SearchMd, Heart } from "@untitledui/icons";

export const PetFinderCta = () => {
    const { t } = useTranslation();

    return (
        <section className="relative overflow-hidden bg-brand-primary from-primary-50 to-primary-100 py-16 md:py-24">
            <div className="mx-auto max-w-container px-4 md:px-8">
                <div className="text-center">
                    <Badge color="purple" size="lg" className="mx-auto mb-6">
                        {t("petFinder.badge")}
                    </Badge>
                    <h2 className="text-display-md font-semibold text-primary md:text-display-lg">
                        {t("petFinder.headline")}
                    </h2>
                    <p className="mx-auto mt-4 max-w-3xl text-lg text-primary md:mt-6 md:text-xl">
                        {t("petFinder.description")}
                    </p>
                </div>

                <div className="mt-12 grid gap-8 md:grid-cols-3">
                    {/* Scan QR Code */}
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                            <QrCode01 className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-primary">
                            {t("petFinder.steps.scanQr.title")}
                        </h3>
                        <p className="mt-2 text-sm text-primary">
                            {t("petFinder.steps.scanQr.description")}
                        </p>
                    </div>

                    {/* Enter Pet ID */}
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                            <SearchMd className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-primary">
                            {t("petFinder.steps.enterId.title")}
                        </h3>
                        <p className="mt-2 text-sm text-primary">
                            {t("petFinder.steps.enterId.description")}
                        </p>
                    </div>

                    {/* Connect with Owner */}
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                            <Heart className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-primary">
                            {t("petFinder.steps.reunite.title")}
                        </h3>
                        <p className="mt-2 text-sm text-primary">
                            {t("petFinder.steps.reunite.description")}
                        </p>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                    <a
                        href="https://cheebo.neuralbey.com/lost"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all transform hover:scale-105"
                    >
                        {t("petFinder.enterIdButton")}
                    </a>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-sm text-primary font-medium">
                        {t("petFinder.successStories")}
                    </p>
                    <p className="mt-2 text-xs text-primary">
                        {t("petFinder.emergencyText")}
                    </p>
                </div>
            </div>
        </section>
    );
};