import { Heart, MessageCircle01, QrCode01, SearchMd, ShoppingBag01, Users01 } from "@untitledui/icons";
import { useTranslation } from "react-i18next";
import { FeatureRow } from "../features/feature-row";
import { SectionHeader } from "../features/section-header";

export const FeaturesGrid = () => {
    const { t } = useTranslation();

    return (
        <section
            id="features"
            className="max-w-10xl flex flex-col gap-12 overflow-hidden bg-primary px-4 py-16 sm:gap-16 sm:px-6 md:gap-20 md:py-24 lg:gap-24 lg:px-8"
        >
            <SectionHeader title={t("features.headline")} description={t("features.description")} />
            <FeatureRow
                icon={<QrCode01 />}
                title={t("features.petIdentifier.title")}
                description={t("features.petIdentifier.description")}
                checklistItems={[]}
                lightImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp"
                darkImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp"
                imageAlt="Pet Identifier Dashboard"
                imagePosition="right"
            />
            <FeatureRow
                icon={<ShoppingBag01 />}
                title={t("features.cheeboStore.title")}
                description={t("features.cheeboStore.description")}
                checklistItems={[]}
                lightImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp"
                darkImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp"
                imageAlt="Cheebo Store Dashboard"
                imagePosition="left"
            />
            <FeatureRow
                icon={<SearchMd />}
                title={t("features.lostPetRecovery.title")}
                description={t("features.lostPetRecovery.description")}
                checklistItems={[]}
                lightImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp"
                darkImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp"
                imageAlt="Lost Pet Recovery Dashboard"
                imagePosition="right"
            />
            <FeatureRow
                icon={<Heart />}
                title={t("features.petAdoptionHub.title")}
                description={t("features.petAdoptionHub.description")}
                checklistItems={[]}
                lightImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp"
                darkImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp"
                imageAlt="Pet Adoption Hub Dashboard"
                imagePosition="left"
            />
            <FeatureRow
                icon={<MessageCircle01 />}
                title={t("features.communityConnect.title")}
                description={t("features.communityConnect.description")}
                checklistItems={[]}
                lightImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp"
                darkImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp"
                imageAlt="Community Connect Dashboard"
                imagePosition="right"
            />
            <FeatureRow
                icon={<Users01 />}
                title={t("features.expertSupport.title")}
                description={t("features.expertSupport.description")}
                checklistItems={[]}
                lightImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-light-01.webp"
                darkImageSrc="https://www.untitledui.com/marketing/screen-mockups/dashboard-desktop-mockup-dark-01.webp"
                imageAlt="Expert Support Dashboard"
                imagePosition="left"
            />
        </section>
    );
};
