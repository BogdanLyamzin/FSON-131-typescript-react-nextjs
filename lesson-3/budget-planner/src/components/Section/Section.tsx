import type { ReactNode } from "react";

import "./Section.css";

type SectionProps = {
    title: string;
    children: ReactNode;
}

export function Section({title, children}: SectionProps) {
    return (
        <section>
            <h2 className="title">{title}</h2>
            {children}
        </section>
    )
}