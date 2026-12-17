import Footer from "@/components/layout/marketing/footer";
import LegalLayout from "../components/layout/legalLayout";
import Header from "@/components/layout/dashboard/header";
import { ShieldCheck, CreditCard, Zap, HelpCircle } from "lucide-react";

export default function CreditsFaqsPage() {
  return (
    <>
      <Header />
      <LegalLayout
        title="FAQs About OMniCredits"
        updatedAt="March 8, 2026"
        icon={<CreditCard className="w-6 h-6 text-emerald-400" />}
      >
        <div className="space-y-12">
          {/* Section 1: Definition */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
              1. What are OMniCredits?
            </h3>
            <p className="text-gray-300 leading-relaxed">
              OMniCredits are virtual currency for paying for{" "}
              <strong>OMni AI</strong> services like image/video generation, AI
              models, and other premium features. You can buy credits anytime,
              or earn them through rewards and special offers. Credits are not
              cash and cannot be withdrawn.
            </p>
          </section>

          {/* Section 2: Types & Expiration Table */}
          <section>
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
              2. What types of OMniCredits are there, and do they expire?
            </h3>
            <div className="overflow-x-auto border border-white/10 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-900 text-gray-200">
                  <tr>
                    <th className="p-4 border-b border-white/10">Type</th>
                    <th className="p-4 border-b border-white/10">
                      How to Get Them
                    </th>
                    <th className="p-4 border-b border-white/10">Expiration</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-white/5">
                    <td className="p-4 font-semibold text-gray-200">
                      Subscription Credits
                    </td>
                    <td className="p-4">
                      Included with your OMni AI subscription, granted each
                      billing cycle.
                    </td>
                    <td className="p-4">
                      Unused credits don&apos;t roll over to the next billing
                      cycle.
                    </td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="p-4 font-semibold text-gray-200">
                      Bonus Credits
                    </td>
                    <td className="p-4">
                      Earned through sign-up bonuses, daily check-ins,
                      referrals, etc.
                    </td>
                    <td className="p-4 text-emerald-400">Never expire</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-gray-200">
                      Add-on Credits
                    </td>
                    <td className="p-4">Bought through credit packs.</td>
                    <td className="p-4 text-emerald-400">Never expire</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3 & 4: Cost & Consumption */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section>
              <h3 className="text-xl font-bold mb-4 text-white">
                3. How much do OMniCredits cost?
              </h3>
              <p className="text-gray-300">
                Pricing varies by subscription plan or add-on credit pack.
                Larger packs offer better value. We accept major payment
                methods, including Visa, MasterCard, American Express, and
                PayPal.
              </p>
            </section>
            <section>
              <h3 className="text-xl font-bold mb-4 text-white">
                4. How do OMniCredits get used up?
              </h3>
              <p className="text-gray-300">
                Our credits are deducted based on the tool and model you use,
                video duration, number of outputs, image or video resolution,
                and other factors.
              </p>
            </section>
          </div>

          {/* Section 5: Consumption Order */}
          <section className="bg-blue-500/5 p-6 rounded-2xl border border-blue-500/10">
            <h3 className="text-xl font-bold mb-3 text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-400" /> 5. In what order are
              credits consumed?
            </h3>
            <p className="text-gray-300">
              Credits that expire sooner are used first: <br />
              <span className="font-mono text-blue-400">
                Subscription credits &rarr; Bonus credits &rarr; Add-on credits.
              </span>
            </p>
          </section>

          {/* Section 6 & 7: Checking & Features */}
          <section className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-3 text-white">
                6. How do I check my credit balance?
              </h3>
              <p className="text-gray-300">
                To check your current credit balance and your history of credit
                usage, go to <strong>Billing &rarr; Usage</strong>.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3 text-white">
                7. Why can&apos;t I use certain features?
              </h3>
              <p className="text-gray-300">
                Some features require an active subscription (e.g.,
                watermark-free downloads, privacy protection), regardless of
                your credit balance.
              </p>
            </div>
          </section>

          {/* Section 8 & 9: Post-membership & Refund */}
          <section className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-3 text-white">
                8. Credits after membership expires?
              </h3>
              <p className="text-gray-300">
                Add-on and Bonus credits <strong>don&apos;t expire</strong> and
                remain usable. However, Subscription credits reset at the end of
                each billing cycle and cannot be used after that point.
              </p>
            </div>
            <div className="p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
              <h3 className="text-xl font-bold mb-3 text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" /> 9.
                What&apos;s your refund policy?
              </h3>
              <p className="text-gray-300">
                You can request a refund for subscription credits within{" "}
                <strong>3 days</strong> of your first purchase if you meet
                eligibility criteria. Add-on credits are non-refundable. For
                full details, please check our{" "}
                <a
                  href="/refund-policy"
                  className="text-blue-400 hover:underline"
                >
                  Refund Policy
                </a>
                .
              </p>
            </div>
          </section>
        </div>
      </LegalLayout>
      <Footer />
    </>
  );
}
