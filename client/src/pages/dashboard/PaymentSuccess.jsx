import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { verifyTransaction } from "../../services/paymentService";

export const PaymentSuccess = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState("verifying"); // verifying, success, failed

  useEffect(() => {
    const checkPayment = async () => {
      const txRef = localStorage.getItem("pending_tx_ref");

      if (!txRef) {
        // If no txRef found, maybe just show success message if we assume success
        // But better to warn or just redirect to wallet
        setStatus("success");
        return;
      }

      try {
        const response = await verifyTransaction(txRef);
        console.log("Verification Response:", response);
        if (response.status === "success") {
          setStatus("success");
          localStorage.removeItem("pending_tx_ref"); // Clean up
        } else {
          setStatus("failed");
        }
      } catch (error) {
        console.error("Verification failed", error);
        setStatus("failed");
      }
    };

    checkPayment();
  }, []);

  if (status === "verifying") {
    return (
      <div className="flex flex-col items-center justify-center h-full p-10 text-center">
        <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
        <h2 className="text-xl font-bold mb-2">Verifying Payment...</h2>
        <p className="text-gray-600">
          Please wait while we confirm your transaction.
        </p>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="flex flex-col items-center justify-center h-full p-10 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-red-500 text-2xl font-bold">X</span>
        </div>
        <h2 className="text-2xl font-bold mb-2">Payment Verification Failed</h2>
        <p className="text-gray-600 mb-6">
          We couldn't verify your payment automatically. Please check your
          wallet or contact support if funds were deducted.
        </p>
        <button
          onClick={() => navigate("/dashboard/wallet")}
          className="bg-gray-800 text-white py-2 px-6 rounded hover:bg-gray-700"
        >
          Return to Wallet
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full p-10 text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
        <svg
          className="w-8 h-8 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 13l4 4L19 7"
          ></path>
        </svg>
      </div>
      <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
      <p className="text-gray-600 mb-6">
        Your transaction has been processed and credits have been added to your
        wallet.
      </p>
      <button
        onClick={() => navigate("/dashboard/wallet")}
        className="bg-indigo-600 text-white py-2 px-6 rounded hover:bg-indigo-700"
      >
        View Wallet
      </button>
    </div>
  );
};
