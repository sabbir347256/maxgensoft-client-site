"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send } from "lucide-react";

const fieldClass =
  "w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-primary";

const ContactForm = ({ title = "Send Us A Message" }) => {
  const [sent, setSent] = useState(false);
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
      <h3 className="mb-6 text-2xl font-bold text-navy">{title}</h3>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <input placeholder="Your Name" className={fieldClass} {...register("name", { required: "Name is required" })} />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <input
            placeholder="Email Address"
            className={fieldClass}
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
            })}
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>
        <div>
          <input placeholder="Phone Number" className={fieldClass} {...register("phone", { required: "Phone is required" })} />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
        </div>
        <div>
          <input placeholder="Subject" className={fieldClass} {...register("subject")} />
        </div>
        <div className="md:col-span-2">
          <textarea
            rows={5}
            placeholder="Write your message"
            className={fieldClass}
            {...register("message", { required: "Message is required", minLength: { value: 10, message: "Write at least 10 characters" } })}
          />
          {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
        </div>
      </div>

      <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold uppercase text-white transition-colors hover:bg-navy">
        Send Message <Send size={16} />
      </button>
      {sent && <p className="mt-3 text-sm text-emerald-600">Message sent. We will reply soon.</p>}
    </form>
  );
};

export default ContactForm;
