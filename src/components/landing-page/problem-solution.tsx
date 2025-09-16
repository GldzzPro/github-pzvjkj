import { CheckCircle } from "@untitledui/icons";
import { useTranslation } from "react-i18next";

export const ProblemSolution = () => {
    const { t } = useTranslation();
    
    return (
        <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-16 text-center">
                    <h2 className="text-display-md font-semibold text-primary sm:text-display-lg">{t('problemSolution.headline')}</h2>
                    <p className="mt-4 text-lg text-tertiary">{t('problemSolution.description')}</p>
                </div>

                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <div className="space-y-8">
                        <h3 className="mb-6 text-xl font-semibold text-primary">{t('problemSolution.problems.title')}</h3>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-error-50">
                                    <span className="text-sm font-bold text-error-primary">!</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-primary">{t('problemSolution.problems.lostPets.title')}</h4>
                                    <p className="text-sm text-tertiary">{t('problemSolution.problems.lostPets.description')}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-error-50">
                                    <span className="text-sm font-bold text-error-primary">!</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-primary">{t('problemSolution.problems.petProducts.title')}</h4>
                                    <p className="text-sm text-tertiary">{t('problemSolution.problems.petProducts.description')}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-error-50">
                                    <span className="text-sm font-bold text-error-primary">!</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-primary">{t('problemSolution.problems.expertGuidance.title')}</h4>
                                    <p className="text-sm text-tertiary">{t('problemSolution.problems.expertGuidance.description')}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-error-50">
                                    <span className="text-sm font-bold text-error-primary">!</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-primary">{t('problemSolution.problems.community.title')}</h4>
                                    <p className="text-sm text-tertiary">{t('problemSolution.problems.community.description')}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h3 className="mb-6 text-xl font-semibold text-primary">{t('problemSolution.solutions.title')}</h3>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-success-50">
                                    <CheckCircle className="h-4 w-4 text-success-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-primary">{t('problemSolution.solutions.petIdentifier.title')}</h4>
                                    <p className="text-sm text-tertiary">{t('problemSolution.solutions.petIdentifier.description')}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-success-50">
                                    <CheckCircle className="h-4 w-4 text-success-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-primary">{t('problemSolution.solutions.cheeboStore.title')}</h4>
                                    <p className="text-sm text-tertiary">{t('problemSolution.solutions.cheeboStore.description')}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-success-50">
                                    <CheckCircle className="h-4 w-4 text-success-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-primary">{t('problemSolution.solutions.expertSupport.title')}</h4>
                                    <p className="text-sm text-tertiary">{t('problemSolution.solutions.expertSupport.description')}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-success-50">
                                    <CheckCircle className="h-4 w-4 text-success-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-primary">{t('problemSolution.solutions.petCommunity.title')}</h4>
                                    <p className="text-sm text-tertiary">{t('problemSolution.solutions.petCommunity.description')}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};