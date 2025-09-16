import { Heart, MessageCircle01, QrCode01, SearchMd, ShoppingBag01, Users01 } from "@untitledui/icons";
import { useTranslation } from "react-i18next";
import { SectionHeader } from "../features/section-header";
import { Tabs } from "../Tabs-Stack";

export const FeaturesTabsGrid = () => {
    const { t } = useTranslation();

    const featureTabs = [
        {
            title: t("features.petIdentifier.title"),
            value: "petIdentifier",
            content: (
                <div className="w-full overflow-hidden relative h-full rounded-2xl p-8 md:p-12 text-white bg-brand-primary from-primary-600 to-primary-800">
                    <div className="flex flex-col h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <QrCode01 className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold">{t("features.petIdentifier.title")}</h3>
                        </div>
                        <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                            {t("features.petIdentifier.description")}
                        </p>
                        <div className="flex-1 flex items-center justify-center">
                            <img
                                src="/cheebo media/Tag.png"
                                alt="Pet Identifier Tag"
                                className="max-w-full h-auto max-h-64 object-contain rounded-xl shadow-2xl"
                            />
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: t("features.cheeboStore.title"),
            value: "cheeboStore",
            content: (
                <div className="w-full overflow-hidden relative h-full rounded-2xl p-8 md:p-12 text-white bg-brand-primary from-primary-600 to-primary-800">
                    <div className="flex flex-col h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <ShoppingBag01 className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold">{t("features.cheeboStore.title")}</h3>
                        </div>
                        <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                            {t("features.cheeboStore.description")}
                        </p>
                        <div className="flex-1 flex items-center justify-center">
                            <div className="grid grid-cols-2 gap-4 max-w-md">
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                                    <div className="w-12 h-12 bg-white/20 rounded-lg mx-auto mb-2"></div>
                                    <p className="text-sm">Premium Food</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                                    <div className="w-12 h-12 bg-white/20 rounded-lg mx-auto mb-2"></div>
                                    <p className="text-sm">Toys & Treats</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                                    <div className="w-12 h-12 bg-white/20 rounded-lg mx-auto mb-2"></div>
                                    <p className="text-sm">Health Care</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                                    <div className="w-12 h-12 bg-white/20 rounded-lg mx-auto mb-2"></div>
                                    <p className="text-sm">Accessories</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: t("features.lostPetRecovery.title"),
            value: "lostPetRecovery",
            content: (
                <div className="w-full overflow-hidden relative h-full rounded-2xl p-8 md:p-12 text-white bg-brand-primary from-primary-600 to-primary-800">
                    <div className="flex flex-col h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <SearchMd className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold">{t("features.lostPetRecovery.title")}</h3>
                        </div>
                        <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                            {t("features.lostPetRecovery.description")}
                        </p>
                        <div className="flex-1 flex items-center justify-center">
                            <div className="text-center">
                                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <SearchMd className="w-12 h-12 text-white" />
                                </div>
                                <p className="text-lg font-semibold mb-2">Advanced Search Network</p>
                                <p className="text-white/80">Connect with local volunteers and shelters</p>
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: t("features.petAdoptionHub.title"),
            value: "petAdoptionHub",
            content: (
                <div className="w-full overflow-hidden relative h-full rounded-2xl p-8 md:p-12 text-white bg-brand-primary from-primary-600 to-primary-800">
                    <div className="flex flex-col h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <Heart className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold">{t("features.petAdoptionHub.title")}</h3>
                        </div>
                        <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                            {t("features.petAdoptionHub.description")}
                        </p>
                        <div className="flex-1 flex items-center justify-center">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-lg">
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                                    <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                                        <Heart className="w-8 h-8 text-white" />
                                    </div>
                                    <p className="text-sm font-medium">Find Your Match</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                                    <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                                        <Users01 className="w-8 h-8 text-white" />
                                    </div>
                                    <p className="text-sm font-medium">Local Shelters</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                                    <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                                        <MessageCircle01 className="w-8 h-8 text-white" />
                                    </div>
                                    <p className="text-sm font-medium">Easy Connect</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: t("features.communityConnect.title"),
            value: "communityConnect",
            content: (
                <div className="w-full overflow-hidden relative h-full rounded-2xl p-8 md:p-12 text-white bg-brand-primary from-primary-600 to-primary-800">
                    <div className="flex flex-col h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <MessageCircle01 className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold">{t("features.communityConnect.title")}</h3>
                        </div>
                        <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                            {t("features.communityConnect.description")}
                        </p>
                        <div className="flex-1 flex items-center justify-center">
                            <div className="space-y-4 max-w-md w-full">
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/20 rounded-full"></div>
                                    <div>
                                        <p className="font-medium text-sm">Sarah shared a photo</p>
                                        <p className="text-xs text-white/70">"Max loves his new toy!"</p>
                                    </div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/20 rounded-full"></div>
                                    <div>
                                        <p className="font-medium text-sm">Mike asked for advice</p>
                                        <p className="text-xs text-white/70">"Best training tips for puppies?"</p>
                                    </div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/20 rounded-full"></div>
                                    <div>
                                        <p className="font-medium text-sm">Emma joined the group</p>
                                        <p className="text-xs text-white/70">"Excited to be here!"</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: t("features.expertSupport.title"),
            value: "expertSupport",
            content: (
                <div className="w-full overflow-hidden relative h-full rounded-2xl p-8 md:p-12 text-white bg-brand-primary from-primary-600 to-primary-800">
                    <div className="flex flex-col h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                <Users01 className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold">{t("features.expertSupport.title")}</h3>
                        </div>
                        <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                            {t("features.expertSupport.description")}
                        </p>
                        <div className="flex-1 flex items-center justify-center">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-lg">
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                                    <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                                        <Users01 className="w-8 h-8 text-white" />
                                    </div>
                                    <h4 className="font-semibold mb-2">Veterinary Experts</h4>
                                    <p className="text-sm text-white/80">24/7 professional advice</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                                    <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                                        <MessageCircle01 className="w-8 h-8 text-white" />
                                    </div>
                                    <h4 className="font-semibold mb-2">Emergency Support</h4>
                                    <p className="text-sm text-white/80">Instant help when needed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <section id="features" className="max-w-10xl px-4 sm:px-6 lg:px-8 flex flex-col gap-12 overflow-hidden bg-primary py-16 sm:gap-16 md:gap-20 md:py-24 lg:gap-24">
            <SectionHeader title={t("features.headline")} description={t("features.description")} />
            <div className="h-[32rem] md:h-[40rem] [perspective:1000px] relative flex flex-col max-w-6xl mx-auto w-full items-start justify-start">
                <Tabs tabs={featureTabs} />
            </div>
        </section>
    );
};