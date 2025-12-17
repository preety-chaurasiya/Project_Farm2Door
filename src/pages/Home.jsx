import React, { useContext, useEffect, useMemo } from 'react'
import Slider from 'react-slick'
import { useNavigate } from 'react-router-dom'
import { ProductContext } from '../context/ProductContext'
import CategorySection from '../components/CategorySection'
import ProductCard from '../components/ProductCard'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

// banner images
import banner1 from '../assets/Banner/banner1.jpg'
import banner2 from '../assets/Banner/banner2.jpg'
import banner4 from '../assets/Banner/banner4.jpg'
import banner5 from '../assets/Banner/banner5.jpg'

export default function Home() {
  const { filtered, setSearchTerm } = useContext(ProductContext)
  const navigate = useNavigate()

  useEffect(() => {
    setSearchTerm('')
  }, [setSearchTerm])

  const categories = ['Gift', 'Beauty', 'Electronics', 'Fruits']

  // ✅ memoized banner list (performance)
  const heroBanners = useMemo(
    () => [banner1, banner2, banner4, banner5],
    []
  )

  /* ===============================
     HERO BANNER SETTINGS
     =============================== */
  const heroSettings = {
    dots: true,
    infinite: true,
    fade: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    pauseOnHover: false,
    dotsClass: 'slick-dots hero-dots',
  }

  /* ===============================
     FEATURED SLIDER SETTINGS
     =============================== */
  const featuredSettings = {
    dots: false,
    infinite: true,
    speed: 450,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    lazyLoad: 'ondemand',
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  }

  return (
    <div className="page-container">

      {/* ===============================
          HERO BANNER
         =============================== */}
      <div className="hero-banner">
        <Slider {...heroSettings}>
          {heroBanners.map((img, idx) => (
            <div key={idx} className="hero-slide">
              <img src={img} alt={`banner-${idx}`} loading="lazy" />
              <div className="hero-overlay" />
            </div>
          ))}
        </Slider>
      </div>

      {/* ===============================
          CATEGORY SECTIONS
         =============================== */}
      {categories.map((cat) => (
        <CategorySection
          key={cat}
          title={cat}
          products={filtered.filter(
            (p) => (p.category || '').toLowerCase() === cat.toLowerCase()
          )}
          limit={5}
        />
      ))}

      {/* ===============================
          FEATURED PRODUCTS
         =============================== */}
      <section className="featured-section">
        <h2 className="section-title">Featured Products</h2>

        <Slider {...featuredSettings}>
          {filtered.slice(0, 15).map((product) => (
            <div key={product.id} className="featured-slide">
              <ProductCard product={product} useDialog={false} />
            </div>
          ))}
        </Slider>
      </section>
    </div>
  )
}
