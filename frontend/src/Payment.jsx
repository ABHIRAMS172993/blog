import React from "react";
import axios from "axios";
import { CreditCard, Check, Lock } from "lucide-react";
import Header from "./Header";

const Payment = () => {
  const handlePayment = async () => {
    try {
      const token = localStorage.getItem("access");

      const { data } = await axios.post(
        "http://127.0.0.1:8000/create-order/",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const options = {
        key: data.key,
        amount: data.amount,
        currency: "INR",
        order_id: data.order_id,
        name: "Blog Writer",
        description: "Monthly Subscription",

        handler: async function (response) {
          try {
            const verifyResponse = await axios.post(
              "http://127.0.0.1:8000/verify-payment/",
              response,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

            console.log(verifyResponse.data);
            alert("Payment Successful");
          } catch (err) {
            console.log(err.response);
            alert("Verification Failed");
          }
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.log(response.error);
        alert("Payment Failed");
      });

      razorpay.open();
    } catch (err) {
      console.log(err.response);
    }
  };

  return (
    <>
      <Header />
      <div className="relative min-h-[calc(100vh-4rem)] bg-[#FAF8F5] text-[#1C1917] flex items-center justify-center overflow-hidden px-4 py-12">
        {/* Subtle Warm Background Accents */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#2F5E4E]/8 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-[#D4A373]/18 blur-[120px]" />

        {/* Pricing/Payment Card */}
        <div className="max-w-md w-full bg-white/90 backdrop-blur-sm border border-[#E7E5E4] p-8 sm:p-10 rounded-3xl shadow-sm relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-[#2F5E4E]/10 border border-[#2F5E4E]/20 flex items-center justify-center mx-auto mb-6">
            <CreditCard className="w-6 h-6 text-[#2F5E4E]" />
          </div>

          <h1 className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917] tracking-tight text-center">
            Complete{" "}
            <span className="italic text-[#2F5E4E]">Subscription</span>
          </h1>

          {/* Subscription Price Box */}
          <div className="my-6 py-5 bg-[#F3EFEA] rounded-2xl border border-[#E7E5E4] text-center">
            <span className="text-[#57534E] text-xs font-semibold uppercase tracking-widest block mb-1">
              Pro Monthly Plan
            </span>
            <span className="font-serif text-4xl font-semibold text-[#1C1917]">
              ₹199
            </span>
            <span className="text-[#8C857B] text-xs block mt-1">
              billed monthly
            </span>
          </div>

          {/* Features Checklist */}
          <div className="space-y-3.5 mb-8">
            <div className="flex items-center gap-3 text-sm text-[#44403C]">
              <Check className="w-4 h-4 text-[#2F5E4E] shrink-0" />
              <span>Unlimited AI article drafting</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#44403C]">
              <Check className="w-4 h-4 text-[#2F5E4E] shrink-0" />
              <span>Advanced live SEO auditing tools</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#44403C]">
              <Check className="w-4 h-4 text-[#2F5E4E] shrink-0" />
              <span>One-click direct site publishing</span>
            </div>
          </div>

          <button
            onClick={handlePayment}
            className="w-full bg-[#2F5E4E] hover:bg-[#244A3D] text-[#FAF8F5] font-medium py-3.5 px-4 rounded-full shadow-sm active:scale-[0.98] transition-all duration-200 text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Pay ₹199 Now</span>
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};

export default Payment;
