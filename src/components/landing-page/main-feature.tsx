import { ArrowRight, CheckCircle, MessageCircle01, QrCode01 } from "@untitledui/icons";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icon";
import { useTranslation } from "react-i18next";

export const MainFeature = () => {
    const { t } = useTranslation();
    
    return (
        <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <div className="flex flex-col justify-center">
                        <Badge color="brand" size="md" className="mb-4 w-fit">
                            {t('mainFeature.badge')}
                        </Badge>
                        <h2 className="text-display-md font-semibold text-primary sm:text-display-lg">{t('mainFeature.headline')}</h2>
                        <p className="mt-4 text-lg text-tertiary">
                            {t('mainFeature.description')}
                        </p>

                        <div className="mt-8 space-y-4">
                            <div className="flex items-start gap-3">
                                <FeaturedIcon color="brand" size="sm" icon={QrCode01} />
                                <div>
                                    <h3 className="font-semibold text-primary">{t('mainFeature.features.instantScanning.title')}</h3>
                                    <p className="text-sm text-tertiary">{t('mainFeature.features.instantScanning.description')}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <FeaturedIcon color="success" size="sm" icon={CheckCircle} />
                                <div>
                                    <h3 className="font-semibold text-primary">{t('mainFeature.features.recoverySuccess.title')}</h3>
                                    <p className="text-sm text-tertiary">{t('mainFeature.features.recoverySuccess.description')}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <FeaturedIcon color="warning" size="sm" icon={MessageCircle01} />
                                <div>
                                    <h3 className="font-semibold text-primary">{t('mainFeature.features.emergencyNetwork.title')}</h3>
                                    <p className="text-sm text-tertiary">{t('mainFeature.features.emergencyNetwork.description')}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-3">
                            <Button size="lg" iconTrailing={ArrowRight}>
                                {t('mainFeature.orderButton')}
                            </Button>
                            <Button color="secondary" size="lg">
                                {t('mainFeature.viewDemoButton')}
                            </Button>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="relative rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 p-8">
                            <img src="/cheebo media/cheebo_tag_product.png" alt="Cat wearing Cheebo smart tag" className="h-auto w-full rounded-xl" />
                            <div className="absolute top-4 right-4 rounded-lg bg-white p-3 shadow-lg">
                                <QrCode01 className="h-8 w-8 text-brand-primary" />
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};