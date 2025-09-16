import React from "react";
import { Badge } from "../base/badges/badges";

interface SectionHeaderProps {
    title: string;
    description: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ badge, title, description }) => {
    return (
        <div className="mx-auto w-full max-w-container px-4 md:px-8">
            <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
                <Badge color="brand" size="lg" className="mx-auto mb-6">
                    {title}
                </Badge>
                <p className="mt-4 text-lg text-tertiary md:mt-5 md:text-xl">{description}</p>
            </div>
        </div>
    );
};
