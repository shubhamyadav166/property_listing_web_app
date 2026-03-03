import React from 'react'
import { Link } from 'react-router-dom'
import Section1 from '../componensts/firstSectionOfPrivacy/Section1'

const Blogs = () => {
  return (
    <div className='flex flex-col justify-center mt-15 mb-10'>
      <div>
        {<Section1 terms="Blog And Contentens" image="./Contact_us_front_img.jpg" />}
      </div>
      <div className='container mx-auto p-5 lg:pl-30 lg:pr-30'>
        <div className='flex justify-center flex-col items-center mt-5 lg:mt-15 text-xl lg:text-3xl'>
          <h1 className="text-3xl lg:text-4xl font-semibold">
            Real Estate Blogs & Insights
          </h1>
          <p className="mt-2 text-gray-600">
            Expert Opinions, Market Trends & Investment Tips
          </p>
        </div>

        <section className='mt-5 lg:mt-10'>
          <p>
            Welcome to the <a href="https://trsinfraventures.com" target="_blank" rel="noopener noreferrer">
              <strong>TRS Infra Ventures Blog</strong>
            </a>, your reliable source for the latest insights, trends, and expert guidance from the real estate industry. Here, we share valuable information to help homebuyers, investors, and business owners make confident and informed property decisions.
          </p>

          <p>
            Whether you are looking to invest in residential property, explore commercial opportunities, or understand the real estate market in Gurgaon and nearby regions, our blogs are designed to simplify complex topics and provide practical knowledge.
          </p>
        </section>

        <section className='mt-10'>
          <h1 className='font-bold'>What You’ll Find on Our Blog</h1>
          <div className='flex flex-col gap-10 mt-5'>
            <div>
              <ul>1. 🏡 Real Estate Market Insights</ul>
              <p className='mt-2 pl-7'>
                Stay updated with current market trends, price movements, and future growth prospects in residential and commercial real estate.
              </p>
            </div>
            <div>          <ul>2. 📈 Investment Guides</ul>
              <p className='mt-2 pl-7'>
                Learn how to identify high-return properties, understand ROI, and choose the right projects for long-term investment success.
              </p>
            </div>
            <div>
              <ul>🏢 Commercial & SCO Property Updates</ul>
              <p className='mt-2 pl-7'>Explore expert insights on commercial spaces, SCO plots, office spaces, and retail investment opportunities.</p>
            </div>
            <div>
              <h1>📝 Buyer Tips & Legal Guidance</h1>
              <p className='mt-2 pl-7'>Understand RERA regulations, documentation processes, property verification, and common mistakes to avoid while buying property.</p>
            </div>
            <div>
              <ul>🌆 Location Spotlights</ul>
              <p className='mt-2 pl-7'>Detailed guides on emerging sectors, prime locations, and upcoming real estate hotspots in Gurgaon and surrounding areas.</p>
            </div>
          </div>

        </section>

        <section className='mt-10'>
          <h1 className='font-bold'>Why Follow TRS Infra Ventures?</h1>
          <p className='mt-2'>At TRS Infra Ventures, we believe informed decisions lead to smarter investments. Our blog content is:</p>
          <li className='flex flex-col pl-5 gap-5 mt-5'>
            <li> Written by real estate professionals</li>
            <li> Based on market research and on-ground experience</li>
            <li> Focused on transparency and value-driven advice</li>
          </li>
          <p className='mt-5'> Our goal is to empower you with the right knowledge before you invest.</p>

        </section>
        <h1 className='font-bold mt-10'>Stay Connected</h1>
        <p className='mt-2'>We regularly update our blog with fresh content and property insights. Bookmark this page and follow <a className='font-bold' href="www.trsinfraventures.com">TRS Infra Ventures</a> for expert real estate guidance that helps you stay ahead in the market.</p>
      </div>


      <p className='lg:ml-30 mt-5 p-5'> <button className='bg-black  border-2 rounded-2xl border-black p-1 text-white '>   <Link to="/">Return to Home Page </Link></button></p>
    </div>
  )
}

export default Blogs
