import React from 'react'
import { useParams, Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { products, collections } from '../data/products'
import InteractiveProductCard from '../components/InteractiveProductCard'
import Products from './Products'
import { Helmet } from 'react-helmet-async'

const shuffleArray = (array) => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

const Collection = ({ title, description, category, tag }) => {
  const { collectionId } = useParams()
  const location = useLocation()
  
  const collection = collectionId ? collections.find(c => c.id === collectionId) : null
  const collectionProducts = collection ? shuffleArray(products.filter(p => collection.productIds.includes(p.id))) : []
  const displayTitle = collection?.title || title || 'Collection'
  const displayDesc = collection?.description || description || 'Exclusive Collection'
  const displayTag = collection?.tag || 'Collection'

  if (collection) {
    return (
      <>
        <Helmet>
          <title>{displayTitle} | Tamina Beauty Collections</title>
          <meta name="description" content={collection.description || displayDesc} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Tamina Beauty" />
          <meta property="og:url" content={`https://taminabeauty.iyonicorp.com/#/collections/${collectionId}`} />
          <meta property="og:title" content={`${displayTitle} | Tamina Beauty`} />
          <meta property="og:description" content={collection.description || displayDesc} />
          <meta property="og:image" content={collection.heroImage || "https://i.imgur.com/FMWyUYh.png"} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:locale" content="en_US" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={`${displayTitle} | Tamina Beauty`} />
          <meta name="twitter:description" content={collection.description || displayDesc} />
          <meta name="twitter:image" content={collection.heroImage || "https://i.imgur.com/FMWyUYh.png"} />
        </Helmet>
        <div className="collection-page bg-white">
          <section className="relative h-screen min-h-[400px] sm:h-[100dvh] sm:min-h-[500px] flex items-center justify-center overflow-hidden bg-white">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <img
                src={collection.heroImage}
                alt={collection.title}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-primary/50" />
            </motion.div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-4 sm:space-y-6"
              >
                <span className="text-accent text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.5em] mb-4 block">
                  {displayTag}
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black elegant-font tracking-tighter leading-tight text-white px-2">
                  {displayTitle}
                </h1>
                {collection.subtitle && (
                  <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl elegant-font italic font-normal text-accent/90">
                    {collection.subtitle}
                  </p>
                )}
              </motion.div>
            </div>
          </section>

          <section className="py-20 sm:py-32 px-4 sm:px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
                {collectionProducts.map((product, idx) => (
                  <InteractiveProductCard key={product.id} product={product} idx={idx} />
                ))}
              </div>
            </div>
          </section>
        </div>
      </>
    )
  }

  return (
    <>
      <Helmet>
        <title>{displayTitle} | Tamina Beauty Collections</title>
        <meta name="description" content={displayDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Tamina Beauty" />
        <meta property="og:url" content={`https://taminabeauty.iyonicorp.com/#/collections/${collectionId || title?.toLowerCase().replace(/\s+/g, '-')}`} />
        <meta property="og:title" content={`${displayTitle} | Tamina Beauty`} />
        <meta property="og:description" content={displayDesc} />
        <meta property="og:image" content="https://i.imgur.com/FMWyUYh.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${displayTitle} | Tamina Beauty`} />
        <meta name="twitter:description" content={displayDesc} />
        <meta name="twitter:image" content="https://i.imgur.com/FMWyUYh.png" />
      </Helmet>
      <div className="collection-page">
        <div className="pt-20 sm:pt-52 pb-8 sm:pb-10 max-w-[1800px] mx-auto px-4 sm:px-6 md:px-12 text-center">
          <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.5em] text-accent mb-4 sm:mb-6">{displayDesc}</p>
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black elegant-font tracking-tighter uppercase leading-tight">{displayTitle}</h1>
        </div>
        
        <div className="-mt-32">
          <Products forcedCategory={category} forcedTag={tag} />
        </div>
      </div>
    </>
  )
}

export default Collection