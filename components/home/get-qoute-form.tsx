'use client';
import { useState, type FormEvent } from "react";

type Props = {
  productName?: string;
  className?: string;
  variant?: "dark" | "light";
};

export default function QuoteForm({
  productName,
  className = "grid w-full gap-4 items-center mt-5 bg-white/5 backdrop-blur-[10px] md:p-8 p-6 rounded-[19px]",
  variant = "dark",
}: Props) {
  const [loading, setLoading] = useState(false);
  const isDark = variant === "dark";

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      setLoading(true);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        form.reset();
        window.location.href = "/thank-you";
      } else {
        alert(result.error || "Something went wrong");
      }
    } catch (error) {
      console.error("FRONTEND ERROR 👉", error);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className={className}>
      <div className="w-full flex md:flex-row flex-col gap-4">
        <div className="w-full flex flex-col">
          <label
            htmlFor="fullname"
            className="text-sm font-medium leading-none hidden"
          >
            Full Name
          </label>
          <input
            className="hale_input"
            type="text"
            name="fullname"
            id="fullname"
            aria-label="Full Name"
            placeholder="Full Name"
          />
        </div>
        <div className="w-full flex flex-col">
          <label
            htmlFor="phone"
            className="text-sm font-medium leading-none hidden"
          >
            Your Contact
          </label>
          <input
            className="hale_input"
            type="tel"
            name="phone"
            id="phone"
            aria-label="Your Contact"
            placeholder="Your Contact"
          />
        </div>
      </div>
      <div className="w-full flex md:flex-row flex-col gap-4">
        <div className="w-full flex flex-col">
          <label
            htmlFor="email"
            className="text-sm font-medium leading-none hidden"
          >
            Email Address
          </label>
          <input
            className="hale_input"
            type="email"
            name="email"
            id="email"
            aria-label="Email Address"
            placeholder="Email  Address"
          />
        </div>
        <div className="w-full flex flex-col">
          <label
            htmlFor="product"
            className="text-sm font-medium leading-none hidden"
          >
            Product
          </label>
          <input
            className="hale_input"
            type="text"
            name="product"
            id="product"
            defaultValue={productName ?? ""}
            aria-label={productName ? "Product" : "Cosmetics Packaging"}
            placeholder="Cosmetics Packaging"
          />
        </div>
      </div>
      <div className="w-full">
        <label
          htmlFor="message"
          className="text-sm font-medium leading-none hidden"
        >
          Your Message
        </label>
        <textarea
          className="hale_input !rounded-[19px] !min-h-[170px] md:pt-2"
          id="message"
          name="message"
          aria-label="Your Message"
          rows={3}
          placeholder="Write Your Message..."
        ></textarea>
      </div>
      <div className="w-full">
        <input
          type="checkbox"
          className={`bg-transparent px-7 border-2 mr-2 ${
            isDark
              ? "border-white focus:border-secondary outline-white"
              : "border-[#CACACA] focus:border-secondary outline-none"
          }`}
          name="acceptance"
          id="acceptance"
        />
        <label
          htmlFor="acceptance"
          className={`md:text-lg md:md:leading-[56px] text-sm font-normal inline-block ${
            isDark ? "text-white" : "text-title_Clr"
          }`}
        >
          I Agree that my data is collected and Stored.
        </label>
      </div>
      <div className="w-full">
        <button
          type="submit"
          disabled={loading ? true : false}
          className="form_btn"
        >
          {loading ? "SENDING..." : "SUBMIT"}
        </button>
      </div>
    </form>
  );
}
