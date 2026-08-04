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
    <div className="flex justify-center items-center h-screen">
      <button
        onClick={handlePayment}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Pay ₹199
      </button>
    </div>
  );
};

export default Payment;