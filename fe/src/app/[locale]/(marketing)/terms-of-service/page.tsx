import Footer from "@/components/layout/marketing/footer";
import LegalLayout from "../components/layout/legalLayout";
import Header from "@/components/layout/marketing/header";
import { Scale } from "lucide-react";

export default function TermsPage() {
  return (
    <>
      <Header />
      <LegalLayout
        title="Terms Of Service"
        updatedAt="January 23, 2026"
        icon={<Scale className="w-6 h-6 text-blue-400" />}
      >
        <div className="space-y-12">
          {/* Introduction Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">Introduction</h3>
            <p>
              Welcome to <strong>opthousand.com</strong>, an AI-powered video
              generator platform (the "Service"). By accessing or using our
              website at{" "}
              <a
                href="https://opthousand.com/"
                className="text-blue-400 hover:underline"
              >
                https://opthousand.com/
              </a>{" "}
              (the "Site"), you agree to be bound by these Terms and Conditions
              (the "Terms"). These Terms govern your use of the Site and the
              Service provided by opthousand.com ("we," "us," or "our").
            </p>
            <p className="mt-4">
              Please read these Terms carefully before using the Service. If you
              do not agree with any part of these Terms, you must not use the
              Site or the Service.
            </p>
            <p className="mt-4">
              If you still have any questions or concerns regarding the Terms
              and the products/services we offer, you can also check our{" "}
              <strong>Privacy Policy</strong>, or contact us via
              <a
                href="mailto:opthousandcontact@gmail.com"
                className="text-blue-400 hover:underline"
              >
                {" "}
                opthousandcontact@gmail.com
              </a>
              .
            </p>
          </section>

          {/* Eligibility Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">Eligibility</h3>
            <p>
              To use our Service, you must be at least 18 years old or have
              reached the age of majority in your jurisdiction. By using the
              Service, you represent and warrant that you meet this eligibility
              requirement. If you are using the Service on behalf of a company,
              organization, or other entity, you represent and warrant that you
              have the authority to bind that entity to these Terms.
            </p>
          </section>

          {/* Account Registration Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Account Registration
            </h3>
            <p>
              To access certain features of the Service, you may be required to
              create an account. You agree to provide accurate, complete, and
              up-to-date information during the registration process and to
              update such information as necessary. You are responsible for
              safeguarding your account credentials and for any activities or
              actions under your account, whether authorized or not. You must
              notify us immediately if you suspect any unauthorized use and
              activities of your account.
            </p>
          </section>

          {/* Use of the Service Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Use of the Service
            </h3>
            <h4 className="text-xl font-semibold mb-3 text-gray-200">
              Permitted Use
            </h4>
            <p>
              <strong>opthousand.com</strong> grants you a limited,
              non-exclusive, non-transferable, and revocable license to use the
              Service for applicable purposes, subject to these Terms. You agree
              not to use the Service for any purpose that is unlawful or
              prohibited by these Terms.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Prohibited Conduct
            </h4>
            <p>You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300 mt-2">
              <li>
                Use the Service to generate or distribute any content that is
                illegal, harmful, abusive, defamatory, obscene, or otherwise
                objectionable.
              </li>
              <li>
                Attempt to reverse engineer, decompile, or disassemble any part
                of the Service.
              </li>
              <li>
                Use any automated system, including bots, spiders, or scrapers,
                to access the Site or the Service.
              </li>
              <li>
                Engage in any activity that interferes with or disrupts the
                Service or the servers and networks connected to the Service.
              </li>
              <li>
                Use the Service to infringe upon the intellectual property
                rights of others.
              </li>
            </ul>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              App-Specific Permissions and Updates
            </h4>
            <p>By installing the App, you agree that:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300 mt-2">
              <li>
                <strong>opthousand.com</strong> may, from time to time, provide
                automatic updates, bug fixes, and patches to the App without
                prior notice.
              </li>
              <li>
                You may be asked to grant certain device permissions (e.g.,
                camera, microphone, push notifications). Granting these
                permissions indicates your consent to allow{" "}
                <strong>opthousand.com</strong> to use those device features in
                accordance with our <strong>Privacy Policy</strong> and these
                Terms. If you do not wish to grant such permissions, you must
                adjust your device settings or discontinue use of those
                particular features.
              </li>
            </ul>
          </section>

          {/* User Content Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">User Content</h3>
            <h4 className="text-xl font-semibold mb-3 text-gray-200">
              Ownership and Responsibility
            </h4>
            <p>
              You retain ownership of any content, including videos, text,
              images, or other materials, that you upload or generate using the
              Service ("User Content"). You are solely responsible for the User
              Content you create, upload, publish, or share through the Service.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              License to opthousand.com
            </h4>
            <p>
              By submitting User Content to the Service, you grant{" "}
              <strong>opthousand.com</strong> a worldwide, non-exclusive,
              royalty-free, sublicensable, and transferable license to use,
              reproduce, modify, distribute, and display such User Content for
              the purpose of operating, improving, and promoting the Service.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Content Restrictions
            </h4>
            <p>
              You agree not to upload, generate, or share any User Content that:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300 mt-2">
              <li>Is misleading, false, or inaccurate.</li>
              <li>Violates any applicable laws or regulations.</li>
              <li>Engages in unauthorized face-swapping.</li>
              <li>
                Infringes on the intellectual property rights of others
                (including but not limited to film and television, animation,
                game characters, trademarks, and more).
              </li>
              <li>
                Includes any unsolicited promotions, political campaigning or
                solicitations.
              </li>
              <li>
                Shares personal details of others without their explicit
                consent.
              </li>
              <li>
                Discloses information you are not authorized to share due to
                legal, contractual or fiduciary obligations.
              </li>
              <li>
                Could endanger or exploit children by exposing them to
                inappropriate content.
              </li>
              <li>
                Contains any form of malware, viruses, or other harmful code.
              </li>
              <li>Contains explicit sexual material or themes.</li>
              <li>
                Is deemed, in our sole judgment, inappropriate or disruptive to
                other users' experience, or poses potential harm or liability to
                us or others.
              </li>
            </ul>
            <p className="mt-4 italic text-gray-400">
              Any violation of these terms may result in the suspension or
              termination of your account.
            </p>

            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Content Public Visibility
            </h4>
            <p>
              Our Service allows you to generate videos and other content
              ("Generated Content") from the materials you upload or submit,
              such as images, text, or other data ("User Submissions"). You have
              the option to make your Generated Content publicly available, for
              example, by publishing it to the Explore feed.
            </p>
            <p className="mt-4">
              If you set your Generated Content to public, for any files or
              content you upload to the public section of the{" "}
              <strong>opthousand.com</strong> platform (including but not
              limited to models, images, training data, etc.), you expressly
              grant us and our affiliated entities (including but not limited to{" "}
              <strong>opthousand.com</strong> and related products) a perpetual,
              non-exclusive, transferable, sublicensable, free, royalty-free,
              irrevocable, worldwide license to use, display, download, and/or
              distribute such files or content. This also includes creating
              derivative works or assets generated based on your instructions,
              in any form, on current or future internet media.
            </p>
            <p className="mt-4">
              The above license applies to the <strong>opthousand.com</strong>{" "}
              platform and other related business platforms of the company,
              including but not limited to activities related to modifying,
              improving, and enhancing artificial intelligence models, as well
              as promoting and redistributing part or all of the services (and
              their derivative works) in any media format and through any media
              channels.
            </p>
          </section>

          {/* Intellectual Property Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Intellectual Property
            </h3>
            <h4 className="text-xl font-semibold mb-3 text-gray-200">
              Ownership of opthousand.com Content
            </h4>
            <p>
              All intellectual property rights in the Site, the Service, and any
              content provided by <strong>opthousand.com</strong>, including but
              not limited to software, text, graphics, logos, and trademarks,
              are owned by <strong>opthousand.com</strong> or its licensors. You
              are granted no rights or licenses in these materials except as
              expressly stated in these Terms.
            </p>
            <p className="mt-4 text-gray-300">
              To use our Services or User Content in any manner not specified in
              this document, please contact us at{" "}
              <a
                href="mailto:opthousandcontact@gmail.com"
                className="text-blue-400"
              >
                opthousandcontact@gmail.com
              </a>{" "}
              for permission. If permission is granted, you must acknowledge us
              as the owners or licensors of the content used.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              User Feedback
            </h4>
            <p>
              Any feedback, suggestions, or ideas you provide to{" "}
              <strong>opthousand.com</strong> regarding the Service ("Feedback")
              will be the exclusive property of <strong>opthousand.com</strong>.
              You hereby assign all rights in the Feedback to{" "}
              <strong>opthousand.com</strong> and agree that{" "}
              <strong>opthousand.com</strong> is free to use such Feedback
              without any compensation to you.
            </p>
          </section>

          {/* Payment and Subscription Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Payment and Subscription
            </h3>
            <h4 className="text-xl font-semibold mb-3 text-gray-200">Fees</h4>
            <p>
              Certain features of the Service may require payment of fees. You
              agree to pay all applicable fees associated with your use of the
              Service. <strong>opthousand.com</strong> reserves the right to
              change its fees and billing methods at any time upon notice to
              you.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Billing
            </h4>
            <p>
              Payments for the Service may be processed through third-party
              payment processors. By providing payment information, you
              authorize <strong>opthousand.com</strong> and its payment
              processors to charge the applicable fees to your payment method.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Refunds
            </h4>
            <p>
              All fees paid for the Service are non-refundable unless otherwise
              stated. <strong>opthousand.com</strong> may, at its sole
              discretion, provide refunds or credits in specific circumstances.
            </p>
          </section>

          {/* Cancel Subscription Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Cancel Subscription
            </h3>
            <p>
              You can cancel your subscription at any time via your account's
              subscription settings. Here's how: Hover your mouse on your avatar{" "}
              {">"} “Billing” {">"} “Cancel Subscription”
            </p>
            <p className="mt-4">
              After cancellation, your service will remain active until the end
              of your current billing cycle. No further charges will be applied.
            </p>
            <p className="mt-4">
              Cancellation requests must be submitted before the next billing
              date. Failure to do so will result in a charge for the next
              billing period, and this charge is non-refundable.
            </p>
            <p className="mt-4 font-semibold text-red-400">
              No partial refunds or prorated credits will be issued for unused
              time, mid-cycle cancellations, or subscription downgrades under
              any circumstances.
            </p>
          </section>

          {/* Termination Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">Termination</h3>
            <h4 className="text-xl font-semibold mb-3 text-gray-200">
              Termination by You
            </h4>
            <p>
              You may terminate your account at any time by following the
              instructions provided on the Site. Upon termination, your right to
              access and use the Service will immediately cease.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Termination by opthousand.com
            </h4>
            <p>
              <strong>opthousand.com</strong> may terminate or suspend your
              account or access to the Service, with or without notice, for any
              reason, including but not limited to your violation of these
              Terms.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Effect of Termination
            </h4>
            <p>
              Upon termination, all licenses granted to you under these Terms
              will immediately terminate, and you must cease all use of the
              Service. Any accrued rights or obligations will survive
              termination, including those related to payment and intellectual
              property.
            </p>
          </section>

          {/* Disclaimers and Liability Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Disclaimers and Limitation of Liability
            </h3>
            <h4 className="text-xl font-semibold mb-3 text-gray-200">
              Disclaimer of Warranties
            </h4>
            <p className="italic">
              The Service is provided on an "as is" and "as available" basis
              without any warranties of any kind, whether express, implied, or
              statutory. <strong>opthousand.com</strong> does not warrant that
              the Service will be uninterrupted, error-free, or free of harmful
              components. To the fullest extent permitted by law,
              <strong>opthousand.com</strong> disclaims all warranties,
              including, but not limited to, warranties of merchantability,
              fitness for a particular purpose, and non-infringement.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Limitation of Liability
            </h4>
            <p>
              To the maximum extent permitted by law,{" "}
              <strong>opthousand.com</strong> will not be liable for any
              indirect, incidental, special, consequential, or punitive damages,
              including loss of profits, data, or use, arising out of or in
              connection with your use of the Service, whether based on
              warranty, contract, tort, or any other legal theory, even if{" "}
              <strong>opthousand.com</strong> has been advised of the
              possibility of such damages.
            </p>
          </section>

          {/* Indemnification Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Indemnification
            </h3>
            <p>
              You agree to indemnify, defend, and hold harmless{" "}
              <strong>opthousand.com</strong> and its officers, directors,
              employees, and agents from and against any claims, liabilities,
              damages, losses, and expenses, including reasonable attorneys'
              fees, arising out of or in any way connected with your use of the
              Service, your violation of these Terms, or your infringement of
              any intellectual property or other rights of any third party.
            </p>
          </section>

          {/* Compliance and Governing Law */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Governing Law and Compliance
            </h3>
            <p>
              These Terms and your use of the Service are governed by and
              construed in accordance with the laws of <strong>Vietnam</strong>.
              Any disputes arising from these Terms shall be resolved in the
              competent courts of Vietnam.
            </p>
            <p className="mt-4 flex items-center gap-2 text-green-400">
              <span className="text-lg">✔️</span> You comply with the laws of
              Vietnam
            </p>
          </section>

          {/* Miscellaneous Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Miscellaneous
            </h3>
            <h4 className="text-xl font-semibold mb-3 text-gray-200">
              Entire Agreement
            </h4>
            <p>
              These Terms constitute the entire agreement between you and{" "}
              <strong>opthousand.com</strong> regarding your use of the Service
              and supersede any prior agreements between you and{" "}
              <strong>opthousand.com</strong>.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Severability
            </h4>
            <p>
              If any provision of these Terms is found to be invalid or
              unenforceable, that provision will be enforced to the maximum
              extent possible, and the remaining provisions will remain in full
              force and effect.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Waiver
            </h4>
            <p>
              The failure of <strong>opthousand.com</strong> to enforce any
              right or provision of these Terms will not be deemed a waiver of
              such right or provision.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Assignment
            </h4>
            <p>
              You may not assign or transfer these Terms or any of your rights
              or obligations under these Terms without the prior written consent
              of <strong>opthousand.com</strong>.{" "}
              <strong>opthousand.com</strong> may freely assign these Terms
              without restriction.
            </p>
          </section>

          {/* Contact Information Section */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">
              Contact Information
            </h3>
            <p className="mb-6">
              If you have any questions or concerns about these Terms, please
              contact us at:
            </p>
            <a
              href="mailto:opthousandcontact@gmail.com"
              className="text-xl font-bold text-blue-400 hover:underline"
            >
              opthousandcontact@gmail.com
            </a>
            <p className="mt-8 text-sm text-gray-400">
              These Terms and Conditions are legally binding between you and{" "}
              <strong>opthousand.com</strong>. By using the Site and the
              Service, you acknowledge that you have read, understood, and agree
              to be bound by these Terms.
            </p>
            <p className="mt-4 text-xs text-gray-500 uppercase tracking-widest">
              © 2026 opthousand.com – All Rights Reserved
            </p>
          </section>
        </div>
      </LegalLayout>
      <Footer />
    </>
  );
}
