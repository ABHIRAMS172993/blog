import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const navigate = useNavigate();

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

            // navigate("/edit-blog");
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
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center overflow-hidden px-4">
      {/* Ambient Gradient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Glassmorphic Pricing/Payment Card */}
      <div className="max-w-md w-full backdrop-blur-md bg-white/[0.02] border border-white/5 p-8 rounded-3xl shadow-2xl relative z-10 hover:border-emerald-500/10 transition-colors duration-500">
        
        {/* Credit Card Icon */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight text-center">
          Complete{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Subscription
          </span>
        </h1>

        {/* Subscription Price Box */}
        <div className="my-6 py-5 bg-slate-900/40 rounded-2xl border border-white/5 text-center">
          <span className="text-slate-500 text-xs font-bold uppercase tracking-widest block mb-1">
            Pro Monthly Plan
          </span>
          <span className="text-4xl font-extrabold text-white">₹199</span>
          <span className="text-slate-400 text-xs block mt-1">billed monthly</span>
        </div>

        {/* Features Checklist */}
        <div className="space-y-3.5 mb-8">
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span>Unlimited AI article drafting</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span>Advanced live SEO auditing tools</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span>One-click direct site publishing</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handlePayment}
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 active:scale-98 transition-all duration-200 uppercase tracking-wider text-xs flex items-center justify-center gap-2"
        >
          <span>Pay ₹199 Now</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Payment;