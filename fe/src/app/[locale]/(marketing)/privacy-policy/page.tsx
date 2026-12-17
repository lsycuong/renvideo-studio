import Footer from "@/components/layout/marketing/footer";
import LegalLayout from "../components/layout/legalLayout";
import Header from "@/components/layout/marketing/header";
import {
  ShieldCheck,
  Database,
  Lock,
  Eye,
  Smartphone,
  Mail,
  Globe,
  UserX,
} from "lucide-react";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <LegalLayout
        title="Privacy Policy"
        updatedAt="January 8, 2026"
        icon={<ShieldCheck className="w-6 h-6 text-emerald-400" />}
      >
        <div className="space-y-12">
          {/* Introduction Section */}
          <section>
            <p className="text-lg leading-relaxed text-gray-300">
              This Privacy Policy of <strong>opthousand.com</strong> (“We,”
              “Us,” or “Our”) describes Our policies and procedures on how we
              might collect, store, use, and/or share Your information when You
              use our Service. This includes use of our website at{" "}
              <a
                href="https://opthousand.com/"
                className="text-blue-400 hover:underline"
              >
                https://opthousand.com/
              </a>{" "}
              (the “Website”) and the <strong>opthousand.com</strong> mobile
              application (the “App”) available on the Apple App Store and
              Google Play Store. The Privacy Policy also tells You about Your
              privacy rights and how the law protects You.
            </p>
            <p className="mt-4">
              We use Your Personal Data to provide and improve the Service. By
              using the Website or the App, You agree to the collection and use
              of information in accordance with this Privacy Policy.
            </p>
            <p className="mt-4 italic">
              Should you have any questions or concerns regarding this Privacy
              Policy and our services, please check our{" "}
              <strong>Terms and Conditions</strong>, or contact us directly via{" "}
              <a
                href="mailto:opthousandcontact@gmail.com"
                className="text-blue-400 hover:underline"
              >
                opthousandcontact@gmail.com
              </a>
              .
            </p>
          </section>

          {/* Interpretation and Definitions Section */}
          <section>
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
              <Globe className="w-6 h-6 text-emerald-400" /> Interpretation and
              Definitions
            </h3>
            <h4 className="text-xl font-semibold mb-3 text-gray-200">
              Interpretation
            </h4>
            <p>
              The words of which the initial letter is capitalized have meanings
              defined under the following conditions. The following definitions
              shall have the same meaning regardless of whether they appear in
              singular or plural.
            </p>

            <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">
              Definitions
            </h4>
            <p className="mb-4">For the purposes of this Privacy Policy:</p>
            <ul className="list-none space-y-4 text-gray-300">
              <li>
                <strong>Website</strong> refers to{" "}
                <strong>opthousand.com</strong>, accessible from{" "}
                <a
                  href="https://opthousand.com/"
                  className="text-blue-400 hover:underline"
                >
                  https://opthousand.com/
                </a>
                .
              </li>
              <li>
                <strong>App</strong> refers to the{" "}
                <strong>opthousand.com</strong> mobile application available for
                download on the Apple App Store and Google Play Store.
              </li>
              <li>
                <strong>Account</strong> means a unique account created by You
                to access our Service or parts of our Service.
              </li>
              <li>
                <strong>Company</strong> (referred to as either "the Company,"
                "We," "Us" or "Our" in this Agreement) refers to{" "}
                <strong>opthousand.com</strong>.
              </li>
              <li>
                <strong>Cookies</strong> are files that are placed on Your
                computer, mobile device, or any other device by a website,
                containing the details of Your browsing history on that website
                among its many uses.
              </li>
              <li>
                <strong>Device</strong> means any device that can access the
                Service such as a computer, a cellphone, a digital tablet, or
                any device on which the App can be installed.
              </li>
              <li>
                <strong>Personal Data</strong> is any information that relates
                to an identified or identifiable individual.
              </li>
              <li>
                <strong>Service</strong> refers to the products, features, or
                tools powered by artificial intelligence, machine learning, or
                similar technologies (collectively, "AI Products") that we
                offer. These tools are designed for functions including Video
                generation, AI automation, and Image analysis, to provide you
                with innovative solutions.
              </li>
              <li>
                <strong>Third-party Social Media Service</strong> refers to any
                website or social network through which a User can log in or
                create an account to use the Service.
              </li>
              <li>
                <strong>You</strong> means the individual accessing or using the
                Service, or the company or other legal entity on behalf of which
                such individual is accessing or using the Service, as
                applicable.
              </li>
            </ul>
          </section>

          {/* Collecting and Using Your Personal Data Section */}
          <section>
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
              <Database className="w-6 h-6 text-emerald-400" /> Collecting and
              Using Your Personal Data
            </h3>
            <h4 className="text-xl font-semibold mb-3 text-gray-200">
              Types of Data We May Collect
            </h4>
            <h5 className="font-bold text-gray-200 mt-4 mb-2">Personal Data</h5>
            <p>
              While using Our Service, whether through the Website or the App,
              We may ask You to provide Us with certain personally identifiable
              information that can be used to contact or identify You.
              Personally identifiable information may include, but is not
              limited to:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Email address</li>
              <li>Usage Data</li>
              <li>Social Media Information</li>
              <li>Web Cookies</li>
            </ul>
            <p className="mt-4">
              If You install or use the App, We may also collect additional
              technical data such as App usage statistics, crash logs, and
              unique device identifiers to help Us monitor and improve the
              functionality and performance of the App.
            </p>

            <h4 className="text-xl font-semibold mt-8 mb-3 text-gray-200">
              Information from Third-Party Social Media Services
            </h4>
            <p>
              The Company allows You to create an account and log in to use the
              Service through the following Third-party Social Media Services:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Google</li>
              <li>Facebook</li>
              <li>Twitter</li>
            </ul>
            <p className="mt-4">
              If You decide to register through or otherwise grant us access to
              a Third-Party Social Media Service, We may collect Personal Data
              that is already associated with Your third-party account, such as
              Your name, Your email address, Your activities, or Your contact
              list.
            </p>

            <h4 className="text-xl font-semibold mt-8 mb-3 text-gray-200">
              Tracking Technologies and Cookies
            </h4>
            <p>
              We use Cookies and similar tracking technologies to track the
              activity on Our Service and store certain information. Tracking
              technologies used include beacons, tags, and scripts to collect
              and track information and to improve and analyze Our Service.
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-3">
              <li>
                <strong>Cookies or Browser Cookies:</strong> A cookie is a small
                file placed on Your Device. You can instruct Your browser to
                refuse all Cookies or to indicate when a Cookie is being sent.
                However, if You do not accept Cookies, You may not be able to
                use some parts of Our Service.
              </li>
            </ul>
            <p className="mt-4">
              When using the App, We may also employ mobile analytics software
              and other tracking technologies to gather App-related performance
              information.
            </p>
          </section>

          {/* Device Features Section */}
          <section>
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
              <Smartphone className="w-6 h-6 text-emerald-400" /> Permissions
              and Device Features in the App
            </h3>
            <p>
              Depending on the functionality You choose to use within the App,
              We may request access to certain features or data on Your Device,
              such as:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>
                <strong>Camera and Photos:</strong> To allow for video creation
                or image analysis.
              </li>
              <li>
                <strong>Push Notifications:</strong> To notify You about
                updates, features, or Service-related messages.
              </li>
              <li>
                <strong>Microphone:</strong> If voice or audio input is part of
                the Service’s functionality.
              </li>
            </ul>
            <p className="mt-4 italic text-gray-400">
              You can manage or revoke these permissions at any time in Your
              Device's settings. However, please note that disabling certain
              permissions may limit or block the functionality of certain
              Service features in the App.
            </p>
          </section>

          {/* Biometric & Face Data Section */}
          <section className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
              <Eye className="w-6 h-6 text-emerald-400" /> Face Data, Photos,
              and iOS Biometric Usage
            </h3>
            <p>
              On iOS, our app does not collect or process any facial recognition
              data or biometric identifiers for AI or analytics purposes.
            </p>
            <p className="mt-4">
              If you choose to log in with "Sign in with Apple", the system may
              use Face ID or other biometric authentication methods to verify
              your identity. However, this authentication is entirely handled by
              Apple, and <strong>OMni AI</strong> does not access or store any
              biometric data.
            </p>
            <p className="mt-4">
              When using features like the camera or photo upload, the images
              may include human faces. These images are used solely for the
              video generations of our AI video effects, such as stylizations or
              transformations.
            </p>
            <p className="mt-4">
              Uploaded images are temporarily stored on our servers for
              processing and are automatically deleted shortly after the video
              is generated. In some cases, the images may be shared with trusted
              third-party rendering providers who are contractually bound not to
              retain or misuse any data.
            </p>
            <p className="mt-4 font-semibold text-emerald-400">
              By using the camera or upload feature, you consent to this limited
              and temporary use of your image strictly for creative purposes.
            </p>
          </section>

          {/* Use of Personal Data Section */}
          <section>
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
              <Lock className="w-6 h-6 text-emerald-400" /> Use of Your Personal
              Data
            </h3>
            <p className="mb-4">
              The Company may use Personal Data for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-300">
              <li>
                <strong>To provide and maintain our Service:</strong> including
                monitoring the usage of our Service on both the Website and the
                App.
              </li>
              <li>
                <strong>To manage Your Account:</strong> to manage Your
                registration as a user of the Service. The Personal Data You
                provide can give You access to different functionalities of the
                Service.
              </li>
              <li>
                <strong>To provide You with news and special offers:</strong>{" "}
                general information about other goods, services, and events
                which we offer, unless You have opted not to receive such
                information.
              </li>
              <li>
                <strong>To manage Your requests:</strong> To attend and manage
                Your requests to Us.
              </li>
              <li>
                <strong>For other purposes:</strong> such as data analysis,
                identifying usage trends, determining the effectiveness of our
                promotional campaigns, and evaluating and improving our Service.
              </li>
            </ul>
          </section>

          {/* Retention and Deletion Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Retention and Deletion
            </h3>
            <h4 className="text-xl font-semibold mb-3 text-gray-200">
              Retention of Your Personal Data
            </h4>
            <p>
              The Company will retain Your Personal Data only for as long as is
              necessary for the purposes set out in this Privacy Policy. We will
              retain and use Your Personal Data to the extent necessary to
              comply with our legal obligations, resolve disputes, and enforce
              our legal agreements and policies.
            </p>
            <p className="mt-4">
              The Company will also retain Usage Data for internal analysis
              purposes. Usage Data is generally retained for a shorter period of
              time, except when this data is used to strengthen security or to
              improve functionality.
            </p>

            <h4 className="text-xl font-semibold mt-8 mb-3 text-gray-200">
              Delete Your Personal Data
            </h4>
            <p>
              You have the right to delete or request that We assist in deleting
              the Personal Data that We have collected about You. Our Service
              may give You the ability to delete certain information about You
              from within the Service.
            </p>
            <p className="mt-4">
              You may update, amend, or delete Your information at any time by
              signing in to Your Account. You may also contact Us to request
              access to, correct, or delete any personal information. Should you
              wish to cease data collection via the App specifically, You can
              uninstall the App at any time.
            </p>
          </section>

          {/* Security Section */}
          <section>
            <h3 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-400" /> Security of
              Your Personal Data
            </h3>
            <p>
              The security of Your Personal Data is important to Us, but
              remember that no method of transmission over the Internet, or
              method of electronic storage is 100% secure. While We strive to
              use commercially acceptable means to protect Your Personal Data,
              We cannot guarantee its absolute security.
            </p>
            <p className="mt-4">
              You are responsible for ensuring the security of Your Device and
              the credentials You use to access the App. We recommend enabling
              all available security features, such as passwords or fingerprint
              locks.
            </p>
          </section>

          {/* Content Restrictions Section */}
          <section>
            <h3 className="text-2xl font-bold mb-6 text-white">
              Content Restrictions
            </h3>
            <p className="mb-4">
              To maintain a safe, ethical, and responsible platform, we have
              established the following content restrictions:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-300">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white block mb-2">
                  Prohibited Content:
                </strong>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Illegal Content (Fraud, violence, illegal goods)</li>
                  <li>Harmful Content (Hatred, discrimination)</li>
                  <li>Explicit or Adult Content (Pornographic material)</li>
                  <li>Intellectual Property Infringement</li>
                  <li>False or Misleading Content</li>
                  <li>Privacy Violations</li>
                  <li>Hate Speech & Bullying</li>
                  <li>Self-Harm and Suicide promotion</li>
                  <li>Spam and Malware</li>
                  <li>Impersonation</li>
                </ul>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <strong className="text-white block mb-2">
                  AI-Generated Content Specifics:
                </strong>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>No Misrepresentation:</strong> You must not
                    represent AI content as created by a human without
                    disclosure.
                  </li>
                  <li>
                    <strong>No Sensitive Data Input:</strong> Do not input
                    racial, political, religious, or health data.
                  </li>
                  <li>
                    <strong>No Harmful Outputs:</strong> Do not use tools to
                    generate offensive or harmful content.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Opting Out Section */}
          <section>
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
              <UserX className="w-6 h-6 text-emerald-400" /> Opting Out of
              Information Use
            </h3>
            <ul className="space-y-4 text-gray-300">
              <li>
                <strong>Browser Settings:</strong> Refuse cookies through your
                browser (may affect functionality).
              </li>
              <li>
                <strong>Personalized Advertising:</strong> Contact us at{" "}
                <a
                  href="mailto:opthousandcontact@gmail.com"
                  className="text-blue-400"
                >
                  opthousandcontact@gmail.com
                </a>{" "}
                to opt out.
              </li>
              <li>
                <strong>Account Deactivation:</strong> Email us to request
                account deactivation. Your data will be handled according to
                applicable privacy regulations.
              </li>
            </ul>
          </section>

          {/* Changes and Contact */}
          <section className="pt-10 border-t border-white/10">
            <h3 className="text-xl font-bold mb-4 text-white">
              Changes to this Privacy Policy
            </h3>
            <p>
              We may update Our Privacy Policy from time to time. Changes are
              effective when they are posted on this page.
            </p>

            <div className="mt-12 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-8 text-center">
              <Mail className="w-10 h-10 text-emerald-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2 text-white">Contact Us</h3>
              <p className="mb-6">
                If you have any questions or concerns about this Privacy Policy,
                please contact us at:
              </p>
              <a
                href="mailto:opthousandcontact@gmail.com"
                className="text-2xl font-bold text-emerald-400 hover:underline transition-all"
              >
                opthousandcontact@gmail.com
              </a>
            </div>
          </section>
        </div>
      </LegalLayout>
      <Footer />
    </>
  );
}
