"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLanguage } from "@/context/LanguageContext";

const NewsletterForm = () => {
  const [sent, setSent] = useState(false);
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    reset();
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md">
      <div className="flex overflow-hidden rounded-md bg-white/10">
        <input
          type="email"
          placeholder={t.forms.newsletterPlaceholder}
          {...register("email", {
            required: t.forms.emailRequired,
            pattern: { value: /^\S+@\S+\.\S+$/, message: t.forms.emailInvalid },
          })}
          className="w-full bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-slate-300"
        />
        <button type="submit" className="bg-primary px-5 text-sm font-semibold uppercase text-white hover:bg-accent">
          {t.forms.subscribe}
        </button>
      </div>
      {errors.email && <p className="mt-1 text-xs text-red-300">{errors.email.message}</p>}
      {sent && <p className="mt-1 text-xs text-emerald-300">{t.forms.subscribed}</p>}
    </form>
  );
};

export default NewsletterForm;
