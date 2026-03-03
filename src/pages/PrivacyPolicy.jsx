import React from 'react'
import { Link } from 'react-router-dom'
import { IoCallOutline } from "react-icons/io5";
import Section1 from '../componensts/firstSectionOfPrivacy/Section1'

const PrivacyPolicy = () => {
    return (
        <div className=''>
            <div>
                <div className='w-full'> {<Section1 terms="Privacy Policy" image="./Contact_us_front_img.jpg" />}</div>

                <div className='container my-8 pl-5 md:pl-10 lg:pl-25 lg:mt-10'>
                    <h1 className='text-3xl text-slate-700 container '>Privacy Policy</h1>
                    <p className='mt-5'>At TRS Infra Ventures, we value your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or interact with our services.</p>
                    <h1 className='my-5 text-2xl'>1. Information We Collect</h1>
                    <ol className='flex flex-col gap-5'>
                        <li>We may collect the following information:</li>

                        <li>Personal details such as name, phone number, email address, and location</li>

                        <li>Property preferences, inquiries, and requirements shared by you</li>

                        <li>Website usage data through cookies, analytics, and tracking tools</li>
                    </ol>
                    <h1 className='my-5 text-2xl'>2. How We Use Your Information</h1>
                    <ol className='flex flex-col gap-5'>
                        <li>Your information is used to:</li>
                        <li>Respond to your inquiries and property-related requests</li>
                        <li>Share updates about relevant projects, properties, offers, or promotions</li>
                        <li>Improve our website experience, services, and marketing efforts</li>
                    </ol>
                    <h1 className='my-5 text-2xl'>3. Data Sharing</h1>
                    <ol className='flex flex-col gap-5'>
                        <li>We do not sell, trade, or rent your personal information to third parties.</li>
                        <li>Your details may be shared only with developers, channel partners, or service providers strictly for purposes related to your property inquiry or transaction.</li>

                        <li>Your details may be shared only with developers, channel partners, or service providers strictly for purposes related to your property inquiry or transaction.</li>
                    </ol>
                    <h1 className='my-5 text-2xl'>4. Data Security</h1>
                    <ol className="flex flex-col gap-5">
                        <li>
                            We implement reasonable security measures to protect your personal information
                            from unauthorized access, misuse, or disclosure.
                        </li>
                        <h1 className='my-5 text-2xl'>5. Third-Party Links</h1>
                        <li>
                            Our website may contain links to third-party websites. TRS Infra Ventures is not
                            responsible for the privacy policies or practices of external websites.
                        </li>
                        <h1 className='my-5 text-2xl'>6. Consent</h1>
                        <li>
                            By using our website and submitting your information, you consent to the collection
                            and use of your data as described in this Privacy Policy.
                        </li>
                        <h1 className='my-5 text-2xl'>7. Updates to This Policy</h1>
                        <li>
                            We reserve the right to update or modify this Privacy Policy at any time. Any changes
                            will be reflected on this page with an updated effective date.
                        </li>
                        <h1 className='my-5 text-2xl'>Contact Us</h1>
                        <li>
                            If you have any questions, concerns, or requests regarding this Privacy Policy, please
                            contact us.
                        </li>
                        <p className="font-semibold flex flex-row gap-2 mt-2 "><span> <IoCallOutline /></span>&nbsp; <span>+91 9289896500</span> </p>
                        <a href=""></a>
                        <Link
                            to="/"
                            className="text-blue-600 hover:underline"
                        >
                            www.trsinfraventures.com
                        </Link>
                    </ol>
                </div>
            </div>
        </div>

    )
}

export default PrivacyPolicy
