"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaClock, FaPencilAlt, FaTruck } from "react-icons/fa";
import { RiArrowDownSLine } from "react-icons/ri";
import {
  PRICE_PER_UNIT_LABEL,
  PRICE_PER_UNIT_ORIGINAL_AMOUNT,
} from "@/lib/pricing";

type Props = {
  productName: string;
  quoteFormClass?: string;
};

export default function FormTabs({
  productName,
  quoteFormClass = "container mx-auto mt-5 rounded-[19px] bg-[#CCCCCCB5]",
}: Props) {
  const [activeTab, setActiveTab] = useState("tab1");
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(10000);

  const {
    register: registerQuote,
    handleSubmit: handleSubmitQuote,
    reset: resetQuote,
    formState: { errors: errorsQuote },
  } = useForm();

  const {
    register: registerCheckout,
    handleSubmit: handleSubmitCheckout,
    reset: resetCheckout,
    formState: { errors: errorsCheckout },
  } = useForm();

  const handleQuantityChange = (value: number) => {
    setQuantity(value);
  };
  const handleQuoteSubmit = async (data: any) => {
    try {
      setLoading(true);

      const payload = {
        name: data.name,
        phone: data.phone,
        email: data.email,
        product: productName,
        length: data.length,
        width: data.width,
        depth: data.depth,
        colors: data.colors,
        qty: data.qty,
        message: data.message,
      };

      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.ok) {
        resetQuote();
        window.location.href = "/thank-you";
      } else {
        alert(result.error || "Failed ❌");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const handleCheckoutSubmit = async (data: any) => {
    try {
      setLoading(true);

      const payload = {
        product: productName,
        dimension: data.dimension,
        box_stock: data.box_stock,
        quantity: quantity,
        printing: data.printing,
        name: data.name,
        email: data.email,
      };

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.ok) {
        resetCheckout();
        window.location.href = "/thank-you";
      } else {
        alert(result.error || "Checkout failed ❌");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="form-tabs" className="mt-10">
      {/* Tabs Buttons */}
      <div className="hale_container !px-0 flex border-b border-gray-300 bg-white z-40">
        <button
          type="button"
          className={`form_tab-btn ${
            activeTab === "tab1" ? "form_tab_active" : ""
          }`}
          onClick={() => setActiveTab("tab1")}
        >
          Request a Quote
        </button>
        <button
          type="button"
          className={`form_tab-btn ${
            activeTab === "tab2" ? "form_tab_active" : ""
          }`}
          onClick={() => setActiveTab("tab2")}
        >
          Standard Sizes
        </button>
      </div>

      <div className="tab-content mt-6">
        {/* TAB 1 */}
        <div className={`${activeTab === "tab1" ? "block" : "hidden"}`}>
          <div className={quoteFormClass}>
            <form
              onSubmit={handleSubmitQuote(handleQuoteSubmit)}
              className="grid w-full gap-2 items-center px-3 sm:px-5 py-6 md:py-10"
            >
              <div className="w-full gap-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    {...registerQuote("name")}
                    className="hale_input"
                    aria-label="Your Name"
                    placeholder="Your Name"
                    required
                  />
                  <input
                    {...registerQuote("phone")}
                    className="hale_input"
                    aria-label="Phone Number"
                    placeholder="Phone Number"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5 mt-2.5">
                  <input
                    {...registerQuote("email")}
                    className="hale_input"
                    aria-label="Email Address"
                    placeholder="Email Address"
                    required
                  />
                  <input
                    value={productName}
                    {...registerQuote("product")}
                    className="hale_input"
                    aria-label="Product"
                    hidden
                  />
                  <input
                    {...registerQuote("qty")}
                    type="nummber"
                    className="hale_input"
                    aria-label="Quantity"
                    placeholder="Quantity"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 mt-2.5">
                  <input
                    {...registerQuote("length")}
                    type="nummber"
                    className="hale_input"
                    aria-label="Length"
                    placeholder="Length"
                  />
                  <input
                    {...registerQuote("width")}
                    type="nummber"
                    className="hale_input"
                    aria-label="Width"
                    placeholder="Width"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 mt-2.5">
                  <div className="relative">
                    <select
                      {...registerQuote("colors")}
                      className="hale_input h-full appearance-none"
                      aria-label="Colors"
                    >
                      <option value="">Colors</option>
                      <option value="1">1 color</option>
                      <option value="2">2 colors</option>
                      <option value="3">3 colors</option>
                      <option value="4">4 colors</option>
                      <option value="5">5 colors</option>
                    </select>
                    <RiArrowDownSLine className="text-xl absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                  <input
                    {...registerQuote("depth")}
                    type="nummber"
                    className="hale_input"
                    aria-label="Depth"
                    placeholder="Depth"
                  />
                </div>

                <textarea
                  {...registerQuote("message")}
                  className="hale_input !rounded-[20px] h-[141px] mt-2.5 pt-2"
                  aria-label="Write Your Message"
                  placeholder="Write Your Message..."
                />

                <div className="flex gap-2 mt-3 items-center">
                  <input
                    type="checkbox"
                    {...registerQuote("agree")}
                    aria-label="I Agree that my data is collected and Stored"
                    required
                  />
                  <label className="cursor-pointer text-sm">
                    I Agree that my data is{" "}
                    <strong>collected and Stored.</strong>
                  </label>
                </div>
              </div>

              <button type="submit" className="btn_secondry w-full">
                {loading ? "Sending..." : "SUBMIT"}
              </button>
            </form>
          </div>
        </div>

        {/* TAB 2 */}
        <div className={`${activeTab === "tab2" ? "block" : "hidden"}`}>
          <div className={quoteFormClass}>
            <form
              onSubmit={handleSubmitCheckout(handleCheckoutSubmit)}
              className="grid w-full gap-2 items-center px-3 sm:px-5 py-6 md:py-10"
            >
              <p className="md:text-[28px] md:leading-normal text-2xl font-bold text-title_Clr">
                Available Sizes for {productName}
              </p>

              <p>
                Choose from our popular Standard Sizes for a quick,
                off-the-shelf solution, or request a Custom Quote for a perfect,
                tailored fit. Whether you need something immediately or designed
                specifically for your brand, we provide flexible options to meet
                every need and budget.
              </p>

              <input
                type="hidden"
                value={productName}
                {...registerCheckout("product")}
                aria-label="Product"
                className="hale_input"
              />

              <div className="w-full gap-2.5">
                <div className="grid grid-cols-2 gap-2.5 mt-2.5">
                  <input
                    {...registerCheckout("name")}
                    className="hale_input"
                    aria-label="Your Name"
                    placeholder="Your Name"
                    required
                  />
                  <input
                    {...registerCheckout("email")}
                    type="email"
                    className="hale_input"
                    aria-label="Email Address"
                    placeholder="Email Address"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-4 grid-cols-2 gap-2 mt-2.5">
                  <div className="relative">
                    <select
                      {...registerCheckout("dimension")}
                      className="hale_input h-full appearance-none"
                      aria-label="Dimension"
                    >
                      <option value="5 x 4 x 1">5 x 4 x 1</option>
                      <option value="6 x 5 x 2">6 x 5 x 2</option>
                    </select>
                    <RiArrowDownSLine className="text-xl absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>

                  <div className="relative">
                    <select
                      {...registerCheckout("box_stock")}
                      className="hale_input h-full appearance-none"
                      aria-label="Box Stock"
                    >
                      <option value="Rigid">Rigid</option>
                      <option value="Foldable">Foldable</option>
                    </select>
                    <RiArrowDownSLine className="text-xl absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>

                  <div className="relative">
                    <select
                      {...registerCheckout("quantity", { required: true })}
                      onChange={(e) =>
                        handleQuantityChange(Number(e.target.value))
                      }
                      className="hale_input appearance-none"
                      aria-label="Quantity"
                    >
                      <option value="10000">10000</option>
                      <option value="20000">20000</option>
                    </select>
                    <RiArrowDownSLine className="text-xl absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>

                  <div className="relative">
                    <select
                      {...registerCheckout("printing")}
                      className="hale_input h-full appearance-none"
                      aria-label="Printing"
                    >
                      <option value="outside_only">Outside only</option>
                      <option value="inside_outside">
                        Inside &amp; outside
                      </option>
                    </select>
                    <RiArrowDownSLine className="text-xl absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <p style={{ marginTop: "20px", fontSize: "16px" }}>
                  <strong>Price:</strong>{" "}
                  <span style={{ textDecoration: "line-through", opacity: 0.6 }}>
                    {PRICE_PER_UNIT_ORIGINAL_AMOUNT}
                  </span>{" "}
                  <span style={{ color: "#2563eb", fontWeight: 600 }}>
                    {PRICE_PER_UNIT_LABEL}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2 justify-between mt-2.5">
                <div className="w-full">
                  <button type="submit" className="btn_secondry w-1/2">
                    {loading ? "Processing..." : "Proceed to Checkout"}
                  </button>
                </div>
              </div>

              {/* ICONS */}
              <div className="grid md:grid-cols-3 grid-cols-2 gap-5 mt-8">
                <div className="text-center text-title_Clr space-y-2.5">
                  <FaClock size={32} className="mx-auto" />
                  <p>
                    <strong>Quick</strong>
                    <br />
                    Turnaround
                  </p>
                </div>

                <div className="text-center text-title_Clr space-y-2.5">
                  <FaPencilAlt size={32} className="mx-auto" />
                  <p>
                    <strong>Free</strong>
                    <br />
                    Designing
                  </p>
                </div>

                <div className="text-center text-title_Clr space-y-2.5">
                  <FaTruck size={32} className="mx-auto" />
                  <p>
                    <strong>Free</strong>
                    <br />
                    Shipping
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
