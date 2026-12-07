"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const fieldClass =
  "w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-primary";

const ContactForm = ({ mode = "message" }) => {
  const [sent, setSent] = useState(false);
  const { t } = useLanguage();
  const f = t.forms;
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
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl bg-soft p-6 md:p-8">
      <h3 className="mb-6 text-2xl font-bold text-navy">{mode === "comment" ? f.commentTitle : f.sendTitle}</h3>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <input placeholder={f.name} className={fieldClass} {...register("name", { required: f.nameRequired })} />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <input
            placeholder={f.email}
            className={fieldClass}
            {...register("email", {
              required: f.emailRequired,
              pattern: { value: /^\S+@\S+\.\S+$/, message: f.emailInvalid },
            })}
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>
        <div>
          <input placeholder={f.phone} className={fieldClass} {...register("phone", { required: f.phoneRequired })} />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
        </div>
        <div>
          <input placeholder={f.subject} className={fieldClass} {...register("subject")} />
        </div>
        <div className="md:col-span-2">
          <textarea
            rows={5}
            placeholder={f.message}
            className={fieldClass}
            {...register("message", { required: f.messageRequired, minLength: { value: 10, message: f.messageMin } })}
          />
          {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
        </div>
      </div>

      <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold uppercase text-white transition-colors hover:bg-navy">
        {f.send} <Send size={16} />
      </button>
      {sent && <p className="mt-3 text-sm text-emerald-600">{f.sent}</p>}
    </form>
  );
};

export default ContactForm;
