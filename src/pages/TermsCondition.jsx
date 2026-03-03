import React from "react";
import { Link } from "react-router-dom";
import { IoCallOutline } from "react-icons/io5";
import Section1 from "../componensts/firstSectionOfPrivacy/Section1";


const TermsCondition = () => {
  return (
    <div className=" ">
      {/* Hero / Header Section */}
      <Section1 terms="Terms & Conditions" />

      {/* Content */}
      <div className="mt-8 pl-5 md:pl-10 lg:pl-25 lg:mt-10">
        <h1 className="my-5 text-2xl">1. Company</h1>
        <ol className="flex flex-col gap-5">
          <li>
            TRS Infra Ventures operates as a real estate consultancy and channel
            partner, facilitating property transactions between buyers, sellers,
            and developers.
          </li>
        </ol>

        <h1 className="my-5 text-2xl">2. Use of Content</h1>
        <ol className="flex flex-col gap-5">
          <li>
            All content on this website, including text, images, logos, and
            property information, is provided for informational purposes only.
          </li>
          <li>
            Unauthorized use, reproduction, or distribution of any content is
            strictly prohibited.
          </li>
        </ol>

        <h1 className="my-5 text-2xl">3. No Guarantee</h1>
        <ol className="flex flex-col gap-5">
          <li>
            Property details, pricing, availability, layouts, and specifications
            are subject to change without prior notice.
          </li>
          <li>
            TRS Infra Ventures does not guarantee the accuracy, completeness, or
            availability of information provided on behalf of developers or
            third parties.
          </li>
        </ol>

        <h1 className="my-5 text-2xl">4. Limitation of Liability</h1>
        <ol className="flex flex-col gap-5">
          <li>
            TRS Infra Ventures shall not be held liable for any direct or indirect
            losses, damages, or claims arising from reliance on information
            presented on this website or shared by our representatives.
          </li>
        </ol>

        <h1 className="my-5 text-2xl">5. User Conduct</h1>
        <ol className="flex flex-col gap-5">
          <li>
            You agree not to misuse this website for any unlawful, fraudulent, or
            harmful activities.
          </li>
          <li>
            This includes spamming, unauthorized access, or interference with
            website operations.
          </li>
        </ol>

        <h1 className="my-5 text-2xl">6. Intellectual Property</h1>
        <ol className="flex flex-col gap-5">
          <li>
            All branding, trademarks, logos, and website content are the
            intellectual property of TRS Infra Ventures or its respective
            content providers.
          </li>
          <li>
            These may not be used without prior written consent.
          </li>
        </ol>

        <h1 className="my-5 text-2xl">7. Jurisdiction</h1>
        <ol className="flex flex-col gap-5">
          <li>These Terms & Conditions are governed by the laws of India.</li>
          <li>
            Any disputes shall be subject to the exclusive jurisdiction of the
            courts in Gurugram, Haryana.
          </li>
        </ol>

        <h1 className="my-5 text-2xl">Contact Us</h1>
        <ol className="flex flex-col gap-5">
          <li>
            For any questions regarding these Terms & Conditions, please contact
            us:
          </li>
          <li className="font-semibold flex flex-row gap-3 "><span> <IoCallOutline /></span>&nbsp; <span>+91 9289896500</span> </li>
          <li>
            <Link
              to="/"
              className="text-blue-600 hover:underline"
            >
              www.trsinfraventures.com
            </Link>
          </li>
        </ol>
      </div>
    </div>
  );
};

export default TermsCondition;
