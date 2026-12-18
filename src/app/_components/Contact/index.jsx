'use client';

import { ContactIntro } from "./Intro";
import { ContactForm } from "./Form";

export function Contact() {
    return (
        <section id="contacto" className="py-20 bg-slate-900 text-white">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <ContactIntro />
                <ContactForm />
            </div>
        </section>
    );
}
