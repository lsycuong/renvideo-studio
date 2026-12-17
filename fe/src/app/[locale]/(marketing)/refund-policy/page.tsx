import Footer from "@/components/layout/marketing/footer";
import LegalLayout from "../components/layout/legalLayout";
import Header from "@/components/layout/marketing/header";
import { RefreshCw, AlertCircle, Mail, Info, CheckCircle2 } from "lucide-react";

export default function RefundPage() {
  return (
    <>
      <Header />
      <LegalLayout
        title="Refund Policy"
        updatedAt="January 26, 2026"
        icon={<RefreshCw className="w-6 h-6 text-purple-400" />}
      >
        <div className="space-y-12">
          {/* Introduction Section */}
          <section>
            <p className="text-lg leading-relaxed text-gray-300 m-0">
              At <strong>OMni AI</strong>, we strive to provide our users with
              the best experience possible. We understand that circumstances may
              change, and you might need to request a refund. Please read our
              refund policy carefully before making a purchase.
            </p>
          </section>

          {/* Refund Eligibility Section */}
          <section>
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-purple-400" /> Refund
              Eligibility
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  Time Limit & Credit Type
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Refund requests are only applicable to{" "}
                  <strong>subscription credits</strong> and must be made within{" "}
                  <span className="text-white font-semibold">3 days</span> of
                  your purchase. For add-on credits, we cannot process any
                  refund requests.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  Credit Usage
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  If you have used more than{" "}
                  <strong>50 subscription credits</strong>, you are
                  <span className="text-red-400 font-semibold">
                    {" "}
                    not eligible
                  </span>{" "}
                  for a refund, regardless of the time since purchase.
                </p>
              </div>
            </div>
          </section>

          {/* How to Request Section */}
          <section>
            <h3 className="text-2xl font-bold mb-6 text-white">
              How to Request a Refund
            </h3>
            <p className="mb-6">
              If you meet the eligibility criteria and wish to request a refund
              for subscription credits, please follow these steps:
            </p>

            <div className="space-y-4">
              {[
                {
                  step: 1,
                  title: "Contact Us",
                  content: (
                    <>
                      Reach out to our support team at{" "}
                      <a
                        href="mailto:opthousandcontact@gmail.com"
                        className="text-blue-400 hover:underline"
                      >
                        opthousandcontact@gmail.com
                      </a>
                      .
                    </>
                  ),
                },
                {
                  step: 2,
                  title: "Provide Details",
                  content:
                    "Include your account details, order number, purchase date, and reason for the refund request.",
                },
                {
                  step: 3,
                  title: "Submit Within 3 Days",
                  content:
                    "Ensure your request is submitted within 3 days of your purchase.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <div>
                    <h5 className="text-white font-semibold mb-1">
                      {item.title}
                    </h5>
                    <p className="text-sm text-gray-400 m-0">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
              <Info className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <p className="text-sm text-amber-200/80 m-0 italic">
                <strong>Tip:</strong> Please note that add-on credits are
                non-refundable.
              </p>
            </div>
          </section>

          {/* Processing Refunds Section */}
          <section>
            <h3 className="text-2xl font-bold mb-6 text-white">
              Processing Refunds
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Once we receive your refund request, we will review it and notify
              you of the outcome soon. If approved, your refund will be
              processed to your original payment method.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <p className="m-0">
                  Please note that the refund amount may be subject to a
                  processing fee
                  <strong> not exceeding six percent (6%)</strong> of the
                  initial payment, and that add-on credits are not refundable.
                </p>
              </div>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <p className="m-0">
                  If you have questions about applicable fees or require further
                  details, please contact our customer service team via{" "}
                  <a
                    href="mailto:opthousandcontact@gmail.com"
                    className="text-blue-400 hover:underline"
                  >
                    opthousandcontact@gmail.com
                  </a>{" "}
                  for assistance.
                </p>
              </div>
            </div>
          </section>

          {/* Changes to This Policy Section */}
          <section className="pt-10 border-t border-white/10">
            <h3 className="text-xl font-bold mb-4 text-white">
              Changes to This Policy
            </h3>
            <p className="text-gray-400 leading-relaxed">
              We reserve the right to update our refund policy at any time. Any
              changes will be reflected on this page, and we encourage you to
              review it periodically.
            </p>
          </section>

          {/* Support CTA Box */}
          <div className="mt-16 bg-gradient-to-br from-purple-600/10 to-blue-600/10 border border-white/10 rounded-3xl p-8 text-center group">
            <Mail className="w-12 h-12 text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-2xl font-bold text-white mb-2">
              Need Further Assistance?
            </h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto text-sm">
              Our billing support team is here to help you with any specific
              questions regarding your transaction history or refund status.
            </p>
            <a
              href="mailto:opthousandcontact@gmail.com"
              className="inline-flex items-center justify-center px-10 py-3 rounded-full bg-white text-black font-bold hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all active:scale-95"
            >
              Email Billing Support
            </a>
          </div>
        </div>
      </LegalLayout>
      <Footer />
    </>
  );
}
