import { useTranslation } from "react-i18next";
import CountUp from "../CountUp";

export const Stats = () => {
    const { t } = useTranslation();
    
    return (
        <section className="border-b border-secondary bg-secondary py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    <div className="text-center">
                        <CountUp to={2000} prefix="+" duration={2.5} delay={0.2} />
                        <div className="text-sm text-tertiary">{t('stats.usersLabel')}</div>
                    </div>
                    <div className="text-center">
                        <CountUp to={20} duration={2} delay={0.4} />
                        <div className="text-sm text-tertiary">{t('stats.veterinariansLabel')}</div>
                    </div>
                    <div className="text-center">
                        <CountUp to={1000} prefix="+" duration={2.5} delay={0.6} />
                        <div className="text-sm text-tertiary">{t('stats.petProductsLabel')}</div>
                    </div>
                    <div className="text-center">
                        <CountUp to={100} prefix="+" duration={2} delay={0.8} />
                        <div className="text-sm text-tertiary">{t('stats.registeredPetsLabel')}</div>
                    </div>
                </div>
            </div>
        </section>
    );
};