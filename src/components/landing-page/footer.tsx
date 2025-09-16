import { Globe01, Heart, MessageCircle01, Share04 } from "@untitledui/icons";
import { useTranslation } from "react-i18next";

export const Footer = () => {
    const { t } = useTranslation();
    
    return (
        <footer className="bg-primary border-t border-secondary">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid gap-8 md:grid-cols-4">
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2">
                            <img src="/cheebo media/Cheebo-logo.png" alt="Cheebo" className="h-8 w-8" />
                            <span className="text-xl font-bold text-primary">Cheebo</span>
                        </div>
                        <p className="mt-4 text-sm text-tertiary">{t('footer.description')}</p>
                        <div className="mt-6 flex gap-4">
                            <a href="#" className="text-tertiary hover:text-primary">
                                <Globe01 className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-tertiary hover:text-primary">
                                <MessageCircle01 className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-tertiary hover:text-primary">
                                <Heart className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-tertiary hover:text-primary">
                                <Share04 className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold text-primary">{t('footer.product.title')}</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.product.features')}</a></li>
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.product.pricing')}</a></li>
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.product.demo')}</a></li>
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.product.api')}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-primary">{t('footer.company.title')}</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.company.about')}</a></li>
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.company.careers')}</a></li>
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.company.press')}</a></li>
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.company.contact')}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-primary">{t('footer.support.title')}</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.support.help')}</a></li>
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.support.documentation')}</a></li>
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.support.community')}</a></li>
                            <li><a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.support.status')}</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 border-t border-secondary pt-8">
                    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                        <p className="text-sm text-tertiary">{t('footer.copyright')}</p>
                        <div className="flex gap-6">
                            <a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.legal.privacy')}</a>
                            <a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.legal.terms')}</a>
                            <a href="#" className="text-sm text-tertiary hover:text-primary">{t('footer.legal.cookies')}</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};