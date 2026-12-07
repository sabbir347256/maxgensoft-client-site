"use client";

import { MapPin, Phone, Mail, Map } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ContactForm from "@/components/forms/ContactForm";
import { useLanguage } from "@/context/LanguageContext";

const cardIcons = [MapPin, Phone, Mail];

const ContactMain = () => {
  const { t, data } = useLanguage();
  const { contactInfo } = data;
  const values = [contactInfo.address, contactInfo.phone, contactInfo.email];

  return (
    <>
      <PageBanner title={t.menu.contact} />
      <section className="py-20">
        <div className="container-x">
          <div className="mb-12 grid gap-6 md:grid-cols-3">
            {t.contact.cards.map((title, i) => {
              const Icon = cardIcons[i];
              return (
                <div key={title} className="rounded-xl bg-white p-6 text-center shadow-lg">
                  <span className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-soft text-primary"><Icon size={28} /></span>
                  <h3 className="mb-1 text-lg font-bold text-navy">{title}</h3>
                  <p className="text-sm">{values[i]}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <ContactForm />
            <div className="grid min-h-80 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
              <div className="text-center">
                <Map size={56} className="mx-auto mb-3" />
                <p className="font-semibold">{t.contact.map}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactMain;
