"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  CreditCard,
  ShieldCheck,
  Loader2,
  Globe,
} from "lucide-react";
import { useTranslations } from "next-intl";

interface PaymentViewProps {
  amount: number;
  description: string;
  planName: string;
  isMonthly: boolean;
  onBack: () => void;
  onClose: () => void;
}

/**
 * Dữ liệu Mock chuẩn cho Sandbox
 */
const VALID_CARD = "4242 4242 4242 4242";
const VALID_EXPIRY = "12 / 30";
const VALID_CVC = "123";
const VALID_OTP = "123456";
const VALID_NAME = "LE SY CUONG";

export default function PaymentView({
  amount,
  description,
  planName,
  isMonthly,
  onBack,
  onClose,
}: PaymentViewProps) {
  const t = useTranslations("billing");

  // --- States cho Form dữ liệu ---
  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardName, setCardName] = useState("");
  const [country, setCountry] = useState("VN");
  const [otp, setOtp] = useState("");

  // --- States cho logic luồng (Flow) ---
  const [isProcessing, setIsProcessing] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // --- States cho lỗi ---
  const [cardError, setCardError] = useState<string | null>(null);
  const [otpError, setOtpError] = useState(false);

  // --- Helper: Định dạng tiền tệ ---
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(val);

  // --- Logic: Định dạng số thẻ (1234 1234...) ---
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    let parts = [];
    for (let i = 0; i < v.length && i < 16; i += 4) {
      parts.push(v.substring(i, i + 4));
    }
    setCardNumber(parts.length ? parts.join(" ") : v);
    setCardError(null);
  };

  // --- Logic: Định dạng hạn dùng (MM / YY) ---
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      setExpiry(v.substring(0, 2) + " / " + v.substring(2, 4));
    } else {
      setExpiry(v);
    }
    setCardError(null);
  };

  // --- Logic: Xử lý Submit Form chính ---
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isCardValid = cardNumber === VALID_CARD;
    const isExpiryValid = expiry === VALID_EXPIRY;
    const isCvcValid = cvc === VALID_CVC;
    const isNameValid = cardName.toUpperCase() === VALID_NAME;

    if (!isCardValid || !isExpiryValid || !isCvcValid || !isNameValid) {
      setCardError("Invalid card details. Please check and try again.");
      return;
    }

    setIsProcessing(true);

    // Giả lập kết nối ngân hàng để hiện OTP (1.5s như bản gốc)
    setTimeout(() => {
      setIsProcessing(false);
      setShowOtp(true);
    }, 1500);
  };

  // --- Logic: Xác nhận OTP ---
  const handleOtpConfirm = () => {
    if (otp !== VALID_OTP) {
      setOtpError(true);
      return;
    }

    setIsProcessing(true); // Trạng thái "Đang kiểm tra..." trên nút OTP

    setTimeout(() => {
      setIsProcessing(false);
      setShowOtp(false);
      setIsSuccess(true);

      // Tự động đóng sau khi thành công (như yêu cầu logic luồng)
      setTimeout(() => {
        onClose();
      }, 3000);
    }, 2000);
  };

  return (
    <motion.div
      key="payment"
      className="flex flex-col md:flex-row w-full h-full bg-white relative overflow-y-auto md:overflow-hidden rounded-3xl shadow-2xl"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      {/* --- CỘT TRÁI: TÓM TẮT ĐƠN HÀNG (DARK THEME) --- */}
      <div className="w-full overflow-y-auto md:w-[45%] bg-[var(--background)] text-white p-8 flex flex-col relative border-r border-white/10">
        <button
          onClick={onBack}
          className="flex cursor-pointer items-center gap-2 text-sm font-bold text-zinc-400 hover:text-white transition-colors mb-8 w-fit"
        >
          <ChevronLeft size={16} /> {t("back")}
        </button>

        <div className="mt-4">
          <p className="text-zinc-400 text-sm font-medium mb-1">
            {t("pay_for")}
          </p>
          <h2 className="text-3xl font-black text-white mb-2">{planName}</h2>
          <div className="text-2xl font-bold text-cyan-400 mb-8">
            {formatCurrency(amount)}
          </div>

          <div className="space-y-4 border-t border-white/10 pt-6">
            <div className="flex justify-between items-center text-sm">
              <span className="text-zinc-400">Service package</span>
              <span className="font-semibold">{planName}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-zinc-400">Billing Cycle</span>
              <span className="font-semibold text-white">
                {isMonthly ? t("cycle_monthly") : t("cycle_yearly")}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-zinc-400">Order ID</span>
              <span className="font-mono text-xs bg-zinc-800 px-2 py-1 rounded text-yellow-400">
                {description}
              </span>
            </div>
          </div>

          <div className="mt-auto pt-10">
            <div className="flex justify-between items-center border-t border-white/10 pt-4">
              <span className="text-lg font-bold">Total amount</span>
              <span className="text-xl font-black text-white">
                {formatCurrency(amount)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* --- CỘT PHẢI: STRIPE CHECKOUT FORM (LIGHT THEME) --- */}
      <div className="w-full overflow-y-auto md:w-[55%] bg-white p-8 md:p-10 flex flex-col relative">
        <h1 className="text-xl font-bold text-gray-800 mb-8">
          Payment details
        </h1>

        <form onSubmit={handleSubmit} className="flex-1">
          {/* Thông tin liên hệ */}
          <section className="mb-8">
            <h2 className="text-[17px] font-semibold mb-4 text-[#1a1f36]">
              Contact information
            </h2>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                Email
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-16 pr-4 py-4 border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:border-[#58a4ff] focus:ring-4 focus:ring-blue-500/10 transition-all"
              />
            </div>
          </section>

          {/* Phương thức thanh toán */}
          <section className="mb-6">
            <h2 className="text-[17px] font-semibold mb-4 text-[#1a1f36]">
              Payment method
            </h2>

            {/* Sandbox Mock Data Hints */}
            <div className="mb-6 flex flex-wrap gap-2 text-[10px] font-bold">
              <div className="flex items-center px-2 py-1 bg-blue-50 text-blue-600 rounded border border-blue-100">
                <span className="opacity-70 mr-1 uppercase">Card:</span> 4242
                4242 4242 4242
              </div>
              <div className="flex items-center px-2 py-1 bg-blue-50 text-blue-600 rounded border border-blue-100">
                <span className="opacity-70 mr-1 uppercase">Exp:</span> 12/30
              </div>
              <div className="flex items-center px-2 py-1 bg-blue-50 text-blue-600 rounded border border-blue-100">
                <span className="opacity-70 mr-1 uppercase">CVC:</span> 123
              </div>
              <div className="flex items-center px-2 py-1 bg-blue-50 text-blue-600 rounded border border-blue-100">
                <span className="opacity-70 mr-1 uppercase">NAME:</span> LE SY
                CUONG
              </div>
              <div className="flex items-center px-2 py-1 bg-pink-50 text-pink-600 rounded border border-pink-100">
                <span className="opacity-70 mr-1 uppercase">OTP:</span> 123456
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <CreditCard size={16} className="text-[#1a1f36]" />
                <span className="font-semibold text-sm text-[#1a1f36]">
                  Credit Card / Debit Card
                </span>
              </div>

              {/* Card Input Container */}
              <div
                className={`border rounded-xl overflow-hidden transition-all duration-200 ${cardError ? "border-[#ff3366] ring-4 ring-pink-500/10" : "border-gray-200 focus-within:border-[#58a4ff] focus-within:ring-4 focus-within:ring-blue-500/10"}`}
              >
                <div className="p-4 bg-white">
                  <label className="block text-[11px] text-gray-400 font-bold uppercase mb-1">
                    Card Information
                  </label>
                  <div className="flex items-center justify-between">
                    <input
                      type="text"
                      placeholder="4242 4242 4242 4242"
                      maxLength={19}
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full text-base outline-none text-gray-800 font-medium placeholder-gray-300"
                    />
                    <div className="flex gap-1 ml-2 shrink-0">
                      <img
                        src="https://js.stripe.com/v3/fingerprinted/img/visa-729c05c240c4bdb47b03ac81d9945bfe.svg"
                        className="w-8"
                        alt="Visa"
                      />
                      <img
                        src="https://js.stripe.com/v3/fingerprinted/img/mastercard-4d8844094130711885b5e41b28c9848f.svg"
                        className="w-8"
                        alt="Mastercard"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex border-t border-gray-100">
                  <input
                    type="text"
                    placeholder="MM / YY"
                    maxLength={7}
                    value={expiry}
                    onChange={handleExpiryChange}
                    className="w-1/2 p-4 border-r border-gray-100 outline-none text-gray-800 font-medium placeholder-gray-300"
                  />
                  <input
                    type="text"
                    placeholder="CVC"
                    maxLength={4}
                    value={cvc}
                    onChange={(e) =>
                      setCvc(e.target.value.replace(/[^0-9]/gi, ""))
                    }
                    className="w-1/2 p-4 outline-none text-gray-800 font-medium placeholder-gray-300"
                  />
                </div>
              </div>
              {cardError && (
                <p className="text-[#ff3366] text-xs mt-2 font-medium">
                  {cardError}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2 text-[#1a1f36]">
                Cardholder Name
              </label>
              <input
                type="text"
                placeholder="Full Name"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-[#58a4ff] focus:ring-4 focus:ring-blue-500/10 transition-all uppercase font-medium text-gray-800"
                required
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-semibold mb-2 text-[#1a1f36]">
                Country or Region
              </label>
              <div className="relative">
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full p-4 rounded-xl border border-gray-200 appearance-none outline-none focus:border-[#58a4ff] font-medium text-gray-800"
                >
                  <option value="VN">Vietnam</option>
                  <option value="US">United States</option>
                  <option value="SG">Singapore</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <Globe size={16} />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-[#ff3366] cursor-pointer hover:brightness-110 text-white font-bold py-4 rounded-xl text-lg transition-all flex justify-center items-center gap-2 shadow-lg shadow-pink-500/20 active:scale-[0.98]"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Processing...</span>
                </>
              ) : (
                <span>Pay Now</span>
              )}
            </button>

            <p className="text-[12px] text-gray-400 text-center mt-6 leading-relaxed">
              By subscribing, you authorize Haiper AI to charge fees according
              to the terms until you cancel.
            </p>
          </section>

          <footer className="flex items-center justify-center gap-4 pt-6 border-t border-gray-100 text-[12px] text-gray-400 mt-auto">
            <a
              href="/terms-of-service"
              className="hover:text-gray-600 transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/privacy-policy"
              className="hover:text-gray-600 transition-colors"
            >
              Privacy Policy
            </a>
          </footer>
        </form>

        {/* --- OVERLAY: XÁC THỰC OTP --- */}
        <AnimatePresence>
          {showOtp && (
            <motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-white/95 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="w-full max-w-[340px] text-center p-8 bg-white rounded-3xl shadow-2xl border border-gray-100">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner shadow-blue-200/50">
                  <ShieldCheck size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Verify Transaction
                </h3>
                <p className="text-sm text-gray-500 mb-8 px-2">
                  The 6-digit verification code has been sent to your device.
                </p>

                <input
                  type="text"
                  maxLength={6}
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value.replace(/[^0-9]/gi, ""));
                    setOtpError(false);
                  }}
                  className={`w-full text-center text-4xl tracking-[12px] py-4 mb-4 bg-gray-50 border-b-4 outline-none font-black transition-all ${otpError ? "border-red-500 text-red-500" : "border-blue-500 text-gray-800"}`}
                />

                {otpError && (
                  <p className="text-red-500 text-xs mb-6 font-bold uppercase tracking-wider">
                    The OTP is incorrect. Please try again (123456).
                  </p>
                )}

                <button
                  onClick={handleOtpConfirm}
                  disabled={isProcessing || otp.length < 6}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20 flex justify-center items-center gap-2"
                >
                  {isProcessing ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    "Verify Transaction"
                  )}
                </button>
                <button
                  onClick={() => setShowOtp(false)}
                  className="w-full mt-6 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-widest"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- OVERLAY: THÀNH CÔNG --- */}
        <AnimatePresence>
          {isSuccess && (
            <motion.div
              className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="checkmark-wrapper mb-8">
                <svg
                  className="checkmark"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 52 52"
                  style={{ width: "100px", height: "100px" }}
                >
                  <circle
                    className="checkmark__circle"
                    cx="26"
                    cy="26"
                    r="25"
                    fill="none"
                    style={{ stroke: "#4bb543", strokeWidth: 2 }}
                  />
                  <path
                    className="checkmark__check"
                    fill="none"
                    d="M14.1 27.2l7.1 7.2 16.7-16.8"
                    style={{ stroke: "#4bb543", strokeWidth: 3 }}
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-black text-gray-900 mt-6 tracking-tight">
                Payment Completed
              </h2>
              <p className="text-gray-500 mt-3 px-12 text-center leading-relaxed">
                Transaction successful. Thank you for using Pollo.ai.
              </p>

              <div className="mt-12 flex items-center gap-3 text-blue-600 font-bold bg-blue-50 px-6 py-3 rounded-full">
                <Loader2 className="animate-spin" size={18} />
                <span className="text-sm uppercase tracking-widest">
                  Returning to the app
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        .checkmark__circle {
          stroke-dasharray: 166;
          stroke-dashoffset: 166;
          stroke-miterlimit: 10;
          animation: stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }
        .checkmark {
          border-radius: 50%;
          display: block;
          stroke-width: 2;
          stroke: #fff;
          stroke-miterlimit: 10;
          box-shadow: inset 0px 0px 0px #4bb543;
          animation:
            fill 0.4s ease-in-out 0.4s forwards,
            scale 0.3s ease-in-out 0.9s both;
        }
        .checkmark__check {
          transform-origin: 50% 50%;
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.8s forwards;
        }
        @keyframes stroke {
          100% {
            stroke-dashoffset: 0;
          }
        }
        @keyframes scale {
          0%,
          100% {
            transform: none;
          }
          50% {
            transform: scale3d(1.1, 1.1, 1);
          }
        }
        @keyframes fill {
          100% {
            box-shadow: inset 0px 0px 0px 50px #4bb543;
          }
        }
      `}</style>
    </motion.div>
  );
}
