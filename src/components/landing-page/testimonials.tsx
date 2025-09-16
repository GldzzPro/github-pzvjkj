import { Star01 } from "@untitledui/icons";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge } from "@/components/base/badges/badges";
import { useTranslation } from "react-i18next";

export const Testimonials = () => {
    const { t } = useTranslation();
    
    return (
        <section className="bg-secondary py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <Badge color="brand" size="lg" className="mb-6 mx-auto">
                        {t('testimonials.badge')}
                    </Badge>
                    <h2 className="text-display-md font-semibold text-primary sm:text-display-lg">{t('testimonials.headline')}</h2>
                    <p className="mt-4 text-lg text-tertiary">{t('testimonials.description')}</p>
                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
                        <div className="mb-4 flex">
                            {[...Array(5)].map((_, i) => (
                                <Star01 key={i} className="h-5 w-5 text-warning-primary" fill="currentColor" />
                            ))}
                        </div>
                        <blockquote className="text-tertiary">
                            "{t('testimonials.testimonial1.quote')}"
                        </blockquote>
                        <div className="mt-4 flex items-center gap-3">
                            <Avatar
                                size="sm"
                                src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2"
                            />
                            <div className="text-left">
                                <p className="font-semibold text-primary">{t('testimonials.testimonial1.name')}</p>
                                <p className="text-sm text-tertiary">{t('testimonials.testimonial1.location')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
                        <div className="mb-4 flex">
                            {[...Array(5)].map((_, i) => (
                                <Star01 key={i} className="h-5 w-5 text-warning-primary" fill="currentColor" />
                            ))}
                        </div>
                        <blockquote className="text-tertiary">
                            "{t('testimonials.testimonial2.quote')}"
                        </blockquote>
                        <div className="mt-4 flex items-center gap-3">
                            <Avatar
                                size="sm"
                                src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2"
                            />
                            <div className="text-left">
                                <p className="font-semibold text-primary">{t('testimonials.testimonial2.name')}</p>
                                <p className="text-sm text-tertiary">{t('testimonials.testimonial2.location')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl bg-primary p-6 shadow-xs ring-1 ring-secondary">
                        <div className="mb-4 flex">
                            {[...Array(5)].map((_, i) => (
                                <Star01 key={i} className="h-5 w-5 text-warning-primary" fill="currentColor" />
                            ))}
                        </div>
                        <blockquote className="text-tertiary">
                            "{t('testimonials.testimonial3.quote')}"
                        </blockquote>
                        <div className="mt-4 flex items-center gap-3">
                            <Avatar
                                size="sm"
                                src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2"
                            />
                            <div className="text-left">
                                <p className="font-semibold text-primary">{t('testimonials.testimonial3.name')}</p>
                                <p className="text-sm text-tertiary">{t('testimonials.testimonial3.location')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};