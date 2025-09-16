import { Download01, Heart, PlusCircle } from "@untitledui/icons";
import { Badge } from "@/components/base/badges/badges";
import { useTranslation } from "react-i18next";

export const HowItWorks = () => {
    const { t } = useTranslation();
    
    return (
        <section id="how-it-works" className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <Badge color="brand" size="lg" className="mb-6 mx-auto">
                        {t('howItWorks.badge')}
                    </Badge>
                    <h2 className="text-display-md font-semibold text-primary sm:text-display-lg">{t('howItWorks.headline')}</h2>
                    <p className="mt-4 text-lg text-tertiary">{t('howItWorks.description')}</p>
                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-3">
                    <div className="text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
                            <Download01 className="h-8 w-8 text-brand-primary" />
                        </div>
                        <h3 className="text-xl font-semibold text-primary">{t('howItWorks.step1.title')}</h3>
                        <p className="mt-2 text-tertiary">{t('howItWorks.step1.description')}</p>
                    </div>

                    <div className="text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
                            <PlusCircle className="h-8 w-8 text-brand-primary" />
                        </div>
                        <h3 className="text-xl font-semibold text-primary">{t('howItWorks.step2.title')}</h3>
                        <p className="mt-2 text-tertiary">{t('howItWorks.step2.description')}</p>
                    </div>

                    <div className="text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
                            <Heart className="h-8 w-8 text-brand-primary" />
                        </div>
                        <h3 className="text-xl font-semibold text-primary">{t('howItWorks.step3.title')}</h3>
                        <p className="mt-2 text-tertiary">{t('howItWorks.step3.description')}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};