import { CheckCircle, Heart } from "@untitledui/icons";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { useTranslation } from "react-i18next";

export const Hero = () => {
    const { t } = useTranslation();
    
    return (
        <section className="relative overflow-hidden bg-primary py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <Badge color="brand" size="lg" className="mb-6 mx-auto">
                        {t('hero.badge')}
                    </Badge>

                    <h1 className="mx-auto max-w-4xl text-display-lg font-semibold text-primary sm:text-display-xl lg:text-display-2xl">
                        {t('hero.headline')}
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-lg text-tertiary sm:text-xl">
                        {t('hero.description')}
                    </p>

                    <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                        <Button size="lg" color="primary">
                            {t('hero.joinNowButton')}
                        </Button>
                        <Button size="lg" color="secondary">
                            {t('hero.learnMoreButton')}
                        </Button>
                    </div>

                    <div className="mt-6 flex items-center justify-center gap-6 text-sm text-tertiary">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="size-4 text-success-primary" />
                            {t('hero.freeDownload')}
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="size-4 text-success-primary" />
                            {t('hero.crossPlatform')}
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="size-4 text-success-primary" />
                            {t('hero.petRecovery')}
                        </div>
                    </div>
                </div>

                {/* Hero Image/App Preview */}
                <div className="mt-16 flex justify-center">
                    <div className="relative">
                        <div className="flex items-end gap-4">
                            {/* iPhone Mockup */}
                            <div className="relative">
                                <div className="h-96 w-48 rounded-3xl bg-secondary p-2 shadow-2xl ring-1 ring-secondary_alt">
                                    <div className="h-full w-full rounded-2xl bg-primary p-4">
                                        <div className="flex flex-col gap-4">
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-sm font-semibold text-primary">PetConnect</h3>
                                                <Badge color="success" size="sm">
                                                    {t('hero.mockup.live')}
                                                </Badge>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3 rounded-lg bg-secondary p-3">
                                                    <div className="flex size-8 items-center justify-center rounded-full bg-brand-solid"></div>
                                                    <div>
                                                        <p className="text-xs font-medium text-primary">{t('hero.mockup.scanPetTag')}</p>
                                                        <p className="text-xs text-tertiary">{t('hero.mockup.petId')}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3 rounded-lg bg-secondary p-3">
                                                    <Avatar
                                                        size="sm"
                                                        src="https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2"
                                                    />
                                                    <div>
                                                        <p className="text-xs font-medium text-primary">{t('hero.mockup.maxFound')}</p>
                                                        <p className="text-xs text-tertiary">{t('hero.mockup.ownerContacted')}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -top-2 -right-2">
                                    <Badge color="brand" size="sm">
                                        {t('hero.mockup.ios')}
                                    </Badge>
                                </div>
                            </div>

                            {/* Android Mockup */}
                            <div className="relative">
                                <div className="h-96 w-48 rounded-3xl bg-secondary p-2 shadow-2xl ring-1 ring-secondary_alt">
                                    <div className="h-full w-full rounded-2xl bg-primary p-4">
                                        <div className="flex flex-col gap-4">
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-sm font-semibold text-primary">{t('hero.mockup.petCommunity')}</h3>
                                                <div className="flex gap-1">
                                                    <Heart className="size-4 text-error-primary" />
                                                    <span className="text-xs text-tertiary">24</span>
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="rounded-lg bg-secondary p-3">
                                                    <div className="mb-2 flex items-center gap-2">
                                                        <Avatar
                                                            size="xs"
                                                            src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=2"
                                                        />
                                                        <span className="text-xs font-medium text-primary">{t('hero.mockup.sarah')}</span>
                                                    </div>
                                                    <p className="text-xs text-tertiary">{t('hero.mockup.adoptedCutie')}</p>
                                                </div>
                                                <div className="rounded-lg bg-secondary p-3">
                                                    <div className="mb-2 flex items-center gap-2">
                                                        <Avatar
                                                            size="xs"
                                                            src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=2"
                                                        />
                                                        <span className="text-xs font-medium text-primary">{t('hero.mockup.mike')}</span>
                                                    </div>
                                                    <p className="text-xs text-tertiary">{t('hero.mockup.trainingTips')}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -top-2 -right-2">
                                    <Badge color="success" size="sm">
                                        {t('hero.mockup.android')}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};