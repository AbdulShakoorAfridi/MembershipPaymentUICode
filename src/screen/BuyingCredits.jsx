import { useState } from "react";

const AMOUNTS = [100, 500, 1000, 2000, 5000, 10000];

export default function BuyingCredits() {
  const [selectedAmount, setSelectedAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");

  const finalAmount = customAmount ? Number(customAmount) : selectedAmount;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-4 pt-6 pb-16 text-white">
        {/* Balance Card */}
        <div className="bg-white text-black rounded-2xl p-4 mt-6 shadow-md">
          <p className="text-sm text-gray-500">Current Balance</p>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">1,300 Credits</h2>
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <svg
                width="42"
                height="34"
                viewBox="0 0 42 34"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_123_13145)">
                  <path
                    d="M21.0089 34H16.9997C13.0026 34.0063 9.13071 32.5758 6.0614 29.9587C2.99208 27.3416 0.920881 23.7047 0.210207 19.6842C-0.371758 15.8328 0.364212 11.894 2.29388 8.53279C4.22355 5.17161 7.22872 2.59389 10.8021 1.23477C12.7844 0.423481 14.8994 0.00447514 17.0347 2.91606e-05C19.6783 2.91606e-05 22.2869 2.91606e-05 24.9655 2.91606e-05C28.9093 -0.0129405 32.7353 1.37318 35.7907 3.92189C38.8462 6.47061 40.9418 10.024 41.72 13.9758C42.0975 16.2365 42.0259 18.5518 41.5096 20.7836C40.9933 23.0155 40.0427 25.1183 38.7145 26.9668C37.3864 28.8152 35.7078 30.3715 33.7789 31.5429C31.8499 32.7144 29.71 33.477 27.4866 33.7853C26.5594 33.9286 25.6231 34.0004 24.6854 34H21.0089ZM3.81671 17C3.88119 20.5582 5.32018 23.9458 7.81957 26.4234C10.319 28.901 13.6758 30.2674 17.1573 30.2242C20.6388 30.277 23.9994 28.9198 26.5054 26.4489C29.0114 23.978 30.4592 20.594 30.5328 17.0358C30.51 15.2687 30.146 13.5236 29.4617 11.9007C28.7773 10.2777 27.7862 8.80889 26.545 7.57852C25.3039 6.34814 23.8372 5.38042 22.2292 4.73093C20.6212 4.08143 18.9035 3.76293 17.1748 3.79371C13.6919 3.74102 10.3306 5.10126 7.82686 7.57652C5.32316 10.0518 3.88118 13.4403 3.81671 17ZM28.9047 29.5263C31.3798 28.8229 33.5813 27.354 35.2073 25.3211C36.272 24.0617 37.0804 22.5981 37.5854 21.0158C38.0904 19.4334 38.2819 17.7641 38.1485 16.1053C38.0402 14.431 37.6103 12.7949 36.8834 11.2904C36.1564 9.78587 35.1467 8.44247 33.9118 7.33687C32.4972 5.98184 30.7773 5.00453 28.9047 4.49161C30.6293 6.06773 32.009 7.99817 32.9537 10.1567C33.8983 12.3152 34.3866 14.6533 34.3866 17.0179C34.3866 19.3826 33.8983 21.7206 32.9537 23.8791C32.009 26.0377 30.6293 27.9681 28.9047 29.5442V29.5263Z"
                    fill="url(#paint0_linear_123_13145)"
                  />
                  <path
                    d="M23.7923 24.4979C23.8023 24.8317 23.7274 25.1625 23.575 25.4579C23.4226 25.7533 23.1979 26.0034 22.9228 26.1836C22.6477 26.3638 22.3317 26.4681 22.0054 26.4863C21.6791 26.5045 21.3538 26.436 21.0612 26.2874C20.3259 25.9474 19.6256 25.5179 18.9078 25.1421C18.4701 24.8916 17.9974 24.659 17.5597 24.3905C17.4463 24.3113 17.312 24.2689 17.1746 24.2689C17.0372 24.2689 16.9029 24.3113 16.7894 24.3905L13.5156 26.18C13.0872 26.4512 12.5766 26.553 12.08 26.4663C11.8455 26.4339 11.6198 26.3533 11.4166 26.2293C11.2135 26.1053 11.037 25.9404 10.8979 25.7447C10.7588 25.549 10.66 25.3266 10.6074 25.0907C10.5548 24.8549 10.5495 24.6106 10.5918 24.3726C10.7669 22.9947 10.9945 21.6168 11.2571 20.239C11.2884 20.0887 11.2789 19.9325 11.2295 19.7874C11.1801 19.6423 11.0928 19.5138 10.977 19.4158C10.0666 18.5211 9.22628 17.6263 8.26338 16.6779C8.01376 16.4641 7.82746 16.1833 7.72539 15.8672C7.62333 15.5511 7.60956 15.2121 7.68564 14.8884C7.78413 14.4854 8.00818 14.1261 8.32399 13.8646C8.63979 13.6031 9.03022 13.4537 9.43637 13.439C10.6794 13.2421 11.9399 13.0274 13.2004 12.8663C13.3273 12.8605 13.4497 12.8167 13.5525 12.7403C13.6552 12.664 13.7337 12.5584 13.7782 12.4368C14.2859 11.3274 14.8111 10.2358 15.3363 9.12632C15.3958 8.98377 15.466 8.84616 15.5464 8.71474C15.6944 8.37442 15.9427 8.08979 16.2565 7.90054C16.5703 7.71128 16.9341 7.62683 17.2971 7.65895C17.6563 7.63787 18.0136 7.72497 18.3248 7.90946C18.636 8.09395 18.8874 8.36772 19.0479 8.69685C19.293 9.18 19.5206 9.66316 19.7482 10.1284C20.0983 10.88 20.466 11.6137 20.7986 12.3832C20.8473 12.5204 20.9349 12.6397 21.0503 12.7258C21.1657 12.8119 21.3036 12.8608 21.4464 12.8663C22.6894 13.0274 23.9149 13.2421 25.1579 13.4211C25.5214 13.4542 25.868 13.5932 26.1566 13.8215C26.4452 14.0499 26.6637 14.3581 26.7861 14.7095C26.9151 15.0561 26.9355 15.4352 26.8446 15.7942C26.7536 16.1533 26.5558 16.4746 26.2784 16.7137L23.5297 19.4874C23.4162 19.5783 23.3322 19.702 23.2884 19.8424C23.2447 19.9829 23.2434 20.1335 23.2846 20.2747C23.5122 21.4737 23.6873 22.6726 23.8799 23.8537C23.863 24.07 23.8337 24.2851 23.7923 24.4979ZM20.7986 16.5884C20.4247 16.4388 20.0272 16.3599 19.6256 16.3558C19.18 16.3358 18.7504 16.1804 18.3917 15.9095C18.0331 15.6385 17.7617 15.2643 17.6123 14.8347C17.5128 14.5189 17.352 14.2267 17.1396 13.9758C16.9645 14.3516 16.8069 14.6737 16.6669 14.9958C16.5222 15.3612 16.2827 15.6793 15.9742 15.9158C15.6657 16.1523 15.2998 16.2983 14.9161 16.3379C14.4734 16.3447 14.0352 16.4294 13.6206 16.5884L14.6535 17.6442C14.9241 17.8968 15.1199 18.2218 15.219 18.5824C15.318 18.9429 15.3162 19.3246 15.2138 19.6842C15.0922 20.1144 15.0332 20.5606 15.0387 21.0084C15.4764 20.8295 15.844 20.5968 16.2292 20.4C16.5156 20.237 16.838 20.1515 17.1658 20.1515C17.4937 20.1515 17.816 20.237 18.1025 20.4L18.9428 20.8474C19.0479 20.8474 19.1529 21.0442 19.3455 20.8474C19.3455 20.4358 19.2229 20.0063 19.1354 19.5947C19.076 19.2709 19.0978 18.9369 19.1988 18.624C19.2999 18.311 19.4768 18.0294 19.7131 17.8053L20.7986 16.5884Z"
                    fill="url(#paint1_linear_123_13145)"
                  />
                </g>
                <defs>
                  <linearGradient
                    id="paint0_linear_123_13145"
                    x1="0.0161133"
                    y1="17"
                    x2="41.9583"
                    y2="17"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#1F38A1" />
                    <stop offset="1" stopColor="#0031FF" />
                  </linearGradient>
                  <linearGradient
                    id="paint1_linear_123_13145"
                    x1="7.63721"
                    y1="17.0744"
                    x2="26.9005"
                    y2="17.0744"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#1F38A1" />
                    <stop offset="1" stopColor="#0031FF" />
                  </linearGradient>
                  <clipPath id="clip0_123_13145">
                    <rect width="42" height="34" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="-mt-10 px-4 pb-28 space-y-6">
        {/* Select Amount */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-semibold mb-4">Select Amount</h3>

          <div className="grid grid-cols-3 gap-3">
            {AMOUNTS.map((amount) => (
              <button
                key={amount}
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount("");
                }}
                className={`py-3 rounded-xl border font-medium transition
                  ${
                    selectedAmount === amount && !customAmount
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white border-gray-300 text-gray-800"
                  }`}
              >
                {amount.toLocaleString()}
              </button>
            ))}
          </div>

          {/* Custom Amount */}
          <div className="mt-4">
            <label className="text-sm text-gray-600 mb-1 block">
              Custom Amount
            </label>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Enter custom credits"
              className="w-full rounded-full border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-semibold mb-4">Payment Method</h3>

          <PaymentOption
            label="Credit Card"
            subLabel="**** 1234"
            active={paymentMethod === "card"}
            onClick={() => setPaymentMethod("card")}
          />

          <PaymentOption
            label="Bank Transfer"
            subLabel="Direct bank transfer"
            active={paymentMethod === "bank"}
            onClick={() => setPaymentMethod("bank")}
          />

          <PaymentOption
            label="Mobile Wallet"
            subLabel="JazzCash / EasyPaisa"
            active={paymentMethod === "wallet"}
            onClick={() => setPaymentMethod("wallet")}
          />
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-semibold mb-4">Payment Summary</h3>

          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-500">Amount</span>
            <span className="font-medium">
              {finalAmount.toLocaleString()} Credits
            </span>
          </div>

          <div className="border-t pt-3 flex justify-between font-semibold">
            <span>Total To Pay</span>
            <span>{finalAmount.toLocaleString()} PKR</span>
          </div>
        </div>

        {/* Info */}
        <div className="text-xs text-gray-500 space-y-1">
          <p>• Minimum purchase: 100 credits</p>
          <p>• Credits are non-refundable except as per our refund policy</p>
          <p>• Processing may take 1–2 minutes</p>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t">
        <button className="w-full bg-blue-600 text-white py-4 rounded-full font-semibold text-lg">
          Proceed to Pay {(finalAmount + 20).toLocaleString()} PKR
        </button>
      </div>
    </div>
  );
}

/* ---------------- Payment Option ---------------- */

function PaymentOption({ label, subLabel, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 p-4 rounded-xl mb-3 border transition
        ${active ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white"}`}
    >
      <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
        {/* icon */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            width="48"
            height="48"
            rx="8"
            fill="url(#paint0_linear_123_13177)"
          />
          <path
            d="M29.6 28.8C29.3878 28.8 29.1843 28.8843 29.0343 29.0343C28.8842 29.1844 28.8 29.3879 28.8 29.6C28.8 29.8122 28.8842 30.0157 29.0343 30.1657C29.1843 30.3157 29.3878 30.4 29.6 30.4H32.8C33.0121 30.4 33.2156 30.3157 33.3656 30.1657C33.5157 30.0157 33.6 29.8122 33.6 29.6C33.6 29.3879 33.5157 29.1844 33.3656 29.0343C33.2156 28.8843 33.0121 28.8 32.8 28.8H29.6ZM11.2 18.8C11.2 17.6331 11.6635 16.5139 12.4887 15.6888C13.3138 14.8636 14.433 14.4 15.6 14.4H32.4C33.5669 14.4 34.6861 14.8636 35.5112 15.6888C36.3364 16.5139 36.8 17.6331 36.8 18.8V29.2C36.8 30.367 36.3364 31.4861 35.5112 32.3113C34.6861 33.1365 33.5669 33.6 32.4 33.6H15.6C14.433 33.6 13.3138 33.1365 12.4887 32.3113C11.6635 31.4861 11.2 30.367 11.2 29.2V18.8ZM15.6 16C14.8573 16 14.1452 16.295 13.6201 16.8201C13.095 17.3452 12.8 18.0574 12.8 18.8V20.8H35.2V18.8C35.2 18.0574 34.905 17.3452 34.3799 16.8201C33.8547 16.295 33.1426 16 32.4 16H15.6ZM35.2 22.4H12.8V29.2C12.8 30.7456 14.0544 32 15.6 32H32.4C33.1426 32 33.8547 31.705 34.3799 31.1799C34.905 30.6548 35.2 29.9426 35.2 29.2V22.4Z"
            fill="black"
          />
          <defs>
            <linearGradient
              id="paint0_linear_123_13177"
              x1="24"
              y1="3.5"
              x2="24"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#B4B4B4" />
              <stop offset="0.528846" stopColor="#DBDBDB" />
              <stop offset="1" stopColor="#B4B4B4" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="text-left">
        <p className="font-medium">{label}</p>
        <p className="text-xs text-gray-500">{subLabel}</p>
      </div>
    </button>
  );
}
