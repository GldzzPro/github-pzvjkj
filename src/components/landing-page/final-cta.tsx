import { ArrowRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { useTranslation } from "react-i18next";

export const FinalCta = () => {
    const { t } = useTranslation();
    
    return (
        <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl bg-gradient-to-r from-brand-primary to-brand-secondary px-8 py-16 text-center text-white">
                    <h2 className="text-display-md font-semibold sm:text-display-lg">{t('finalCta.headline')}</h2>
                    <p className="mt-4 text-lg opacity-90">{t('finalCta.description')}</p>
                    <div className="mt-6 mb-6 flex justify-center">
                        <img 
                            src="/cheebo media/Install-our-app.png" 
                            alt="Install our app" 
                            className="max-w-full h-auto rounded-lg"
                        />
                    </div>
                    <div className="mx-auto mt-6 mb-6 w-full max-w-md rounded-full border border-white/20 h-px"></div>
                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                        <Button 
                            size="lg" 
                            color="secondary" 
                            iconTrailing={ArrowRight}
                            href="https://cheebo.neuralbey.com/platform"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t('finalCta.primaryButton')}
                        </Button>
                        <Button 
                            size="lg" 
                            color="secondary" 
                            className="border-white/20 text-white hover:bg-white/10"
                            href="https://cheebo.neuralbey.com/lost"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t('cta.petFinder')}
                        </Button>
                        <Button 
                            size="lg" 
                            color="secondary" 
                            className="border-white/20 text-white hover:bg-white/10"
                        >
                            {t('finalCta.downloadButton')}
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};