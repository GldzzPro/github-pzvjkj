import { useState } from "react";
import { Button } from "@/components/base/buttons/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useTranslation } from "react-i18next";
import { cx } from "@/utils/cx";

export const Header = () => {
    const { t } = useTranslation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };
    
    return (
        <header className="border-b border-secondary bg-primary">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-8">
                        <img src="/cheebo media/logo-transparent.png" alt="Cheebo" className="h-8 w-8  scale-150" />
                        
                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex md:gap-6">
                            <a href="#features" className="text-sm font-medium text-secondary hover:text-secondary_hover transition-colors">
                                {t('navigation.features')}
                            </a>
                            <a href="#how-it-works" className="text-sm font-medium text-secondary hover:text-secondary_hover transition-colors">
                                {t('navigation.howItWorks')}
                            </a>
                            <a href="#testimonials" className="text-sm font-medium text-secondary hover:text-secondary_hover transition-colors">
                                {t('navigation.testimonials')}
                            </a>
                            <a href="#store" className="text-sm font-medium text-secondary hover:text-secondary_hover transition-colors">
                                {t('navigation.store')}
                            </a>
                        </nav>
                    </div>
                    
                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        <LanguageSwitcher />
                        <Button color="secondary" size="sm">
                            {t('navigation.signIn')}
                        </Button>
                        <Button color="primary" size="sm">
                            {t('navigation.joinNow')}
                        </Button>
                    </div>
                    
                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-3">
                        <LanguageSwitcher />
                        <button
                            onClick={toggleMobileMenu}
                            className="inline-flex items-center justify-center p-2 rounded-md text-secondary hover:text-secondary_hover hover:bg-secondary/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary transition-colors"
                            aria-expanded={isMobileMenuOpen}
                            aria-label="Toggle navigation menu"
                        >
                            <svg
                                className={cx("h-6 w-6 transition-transform duration-200", isMobileMenuOpen && "rotate-90")}
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                            >
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
                
                {/* Mobile Navigation Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden border-t border-secondary">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            <a
                                href="#features"
                                className="block px-3 py-2 text-base font-medium text-secondary hover:text-secondary_hover hover:bg-secondary/10 rounded-md transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {t('navigation.features')}
                            </a>
                            <a
                                href="#how-it-works"
                                className="block px-3 py-2 text-base font-medium text-secondary hover:text-secondary_hover hover:bg-secondary/10 rounded-md transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {t('navigation.howItWorks')}
                            </a>
                            <a
                                href="#testimonials"
                                className="block px-3 py-2 text-base font-medium text-secondary hover:text-secondary_hover hover:bg-secondary/10 rounded-md transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {t('navigation.testimonials')}
                            </a>
                            <a
                                href="#store"
                                className="block px-3 py-2 text-base font-medium text-secondary hover:text-secondary_hover hover:bg-secondary/10 rounded-md transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {t('navigation.store')}
                            </a>
                        </div>
                        
                        {/* Mobile Actions */}
                        <div className="px-2 pb-3 border-t border-secondary pt-3">
                            <div className="flex flex-col gap-2">
                                <Button color="secondary" size="sm" className="w-full justify-center">
                                    {t('navigation.signIn')}
                                </Button>
                                <Button color="primary" size="sm" className="w-full justify-center">
                                    {t('navigation.joinNow')}
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};