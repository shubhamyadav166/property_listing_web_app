import { Route, Routes, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Blogs from './pages/Blogs'
import PropertyPage from './pages/PropertyPage'
import Residential from './pages/Residential'
import Commercial from './pages/Commercial'
import Plots from './pages/Plots'
import ContactUs from './pages/ContactUs'
import TermsCondition from './pages/TermsCondition'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Layout from './Layout'
import ScrollToTop from './ScrollToTop'

import Thankyou from './pages/Thankyou'
import AccordingToLocation from './pages/AccordingToLocation'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'


function App() {


  return (
    <div className='relative'>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/property/:type/:name/:id" element={<PropertyPage />} />
          <Route path="/property/:road/:name" element={<AccordingToLocation />} />
          <Route path="/residential" element={<Residential />} />
          <Route path="/commercial" element={<Commercial />} />
          <Route path="/scoplots" element={< Plots />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/contactUs" element={<ContactUs />} />
          <Route path="/terms-conditions" element={<TermsCondition />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/thank-you" element={<Thankyou />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>

    </div>
  )
}

export default App
