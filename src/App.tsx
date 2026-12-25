import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout, Layout } from './components/Layout'
import BusinessDemo from './pages/BusinessDemo'
import Checkout from './pages/Checkout'
import Confirmation from './pages/Confirmation'
import Courses from './pages/Courses'
import Dashboard from './pages/Dashboard'
import FirstBeat from './pages/FirstBeat'
import Home from './pages/Home'
import Kit from './pages/Kit'
import { CourseHome, LessonPage } from './pages/Learn'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'
import Product from './pages/Product'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:slug" element={<Product />} />
          <Route path="business-demo" element={<BusinessDemo />} />
          <Route path="legal" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="kit" element={<Kit />} />
        <Route path="first-beat" element={<FirstBeat />} />
        <Route element={<AppLayout />}>
          <Route path="checkout/:slug" element={<Checkout />} />
          <Route path="checkout/:slug/confirmation" element={<Confirmation />} />
          <Route path="learn" element={<Dashboard />} />
          <Route path="learn/:slug" element={<CourseHome />} />
          <Route path="learn/:slug/:lessonId" element={<LessonPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
