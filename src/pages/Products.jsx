import ActionLabel from '@/components/ui/ActionLabel'
import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import PageWrapper from '@/components/layout/PageWrapper'
import ImageWrapper from '@/components/ui/ImageWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import DentalWorkflow from '@/components/sections/DentalWorkflow'
import MailStormWorkflow from '@/components/sections/MailStormWorkflow'
import PayNestWorkflow from '@/components/sections/PayNestWorkflow'
import { products } from '@/data/products'
import { productPhotography } from '@/data/media'
import { getPageMeta } from '@/data/metadata'
import { storyFadeUp } from '@/animations/presets'
import '@/styles/home-hero.css'
import '@/styles/products-page.css'

const meta = getPageMeta('products')
const [dentalOne, mailStorm, payNestPro] = products

const productStories = [
  {
    product: dentalOne,
    photo: productPhotography.dentalone,
    headingLines: ['One appointment, from', 'reception to billing.'],
    copy: 'Reception schedules the visit, the clinician records treatment in the patient\u2019s chart, and the front desk prepares the invoice from the same clinic record.',
    workflow: <DentalWorkflow animated />,
    primaryLabel: 'Book a DentalOne demo',
    secondaryLink: { label: 'Visit DentalOne', href: dentalOne.website },
    mosaicDirection: 'diagonal',
    reverse: false,
    flagship: true,
    eager: true,
  },
  {
    product: mailStorm,
    photo: productPhotography.mailstorm,
    headingLines: ['From a contact list', 'to a scheduled campaign.'],
    copy: 'Import contacts from CSV or Excel, organize audience groups, personalize an email template, schedule the send, and check recipient delivery or bounce status.',
    workflow: <MailStormWorkflow animated />,
    primaryLabel: 'Book a MailStorm demo',
    secondaryLink: { label: 'Open MailStorm', href: mailStorm.website },
    mosaicDirection: 'reverse',
    reverse: true,
    flagship: false,
    eager: false,
  },
  {
    product: payNestPro,
    photo: productPhotography['paynest-pro'],
    headingLines: ['Bring leave and payroll', 'into one review.'],
    copy: 'Bring attendance, leave deductions, statutory calculations, payroll registers, and PDF payslip preparation together for the person running monthly pay.',
    workflow: <PayNestWorkflow animated />,
    primaryLabel: 'Book a PayNest Pro demo',
    secondaryLink: { label: 'Open PayNest Pro', href: payNestPro.website },
    mosaicDirection: 'up',
    reverse: false,
    flagship: false,
    eager: false,
  },
]

/**
 * Products — Unified two-column product family layout modelled on DentalOne:
 * image on one side, details (name & audience -> headline -> description ->
 * interactive workflow -> action buttons) on the other, alternating desktop order
 * and stacking consistently on mobile (image -> details -> actions).
 */
export default function Products() {
  const { hash } = useLocation()
  const navigate = useNavigate()
  const reduced = useReducedMotion()

  useEffect(() => {
    if (/^#?nyay[-_]?saathi$/i.test(hash)) {
      navigate('/products', { replace: true })
    }
  }, [hash, navigate])

  const sectionMotion = reduced
    ? {}
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.12 },
      }

  return (
    <PageWrapper
      title={meta.title}
      description={meta.description}
      className="products-page"
      initial={false}
    >
      {/* Opening Header & Compact Jump Navigation */}
      <motion.header
        className="products-opening container-max"
        aria-labelledby="products-hero-heading"
        initial={reduced ? false : 'hidden'}
        animate="visible"
      >
        <motion.p className="products-eyebrow" variants={storyFadeUp(0)}>
          Products
        </motion.p>
        <RevealHeading
          as="h1"
          id="products-hero-heading"
          className="products-headline"
          lines={['Software for clinics,', 'campaigns and payroll.']}
        />
        <motion.nav
          className="products-jump"
          aria-label="Jump to product"
          variants={storyFadeUp(0.18)}
        >
          <Link to="#dentalone" className="products-jump-link"><ActionLabel>DentalOne</ActionLabel></Link>
          <span className="products-jump-sep" aria-hidden="true">·</span>
          <Link to="#mailstorm" className="products-jump-link"><ActionLabel>MailStorm</ActionLabel></Link>
          <span className="products-jump-sep" aria-hidden="true">·</span>
          <Link to="#paynest-pro" className="products-jump-link"><ActionLabel>PayNest Pro</ActionLabel></Link>
        </motion.nav>
      </motion.header>

      <div className="products-stories container-max">
        {productStories.map(({
          product,
          photo,
          headingLines,
          copy,
          workflow,
          primaryLabel,
          secondaryLink,
          mosaicDirection,
          reverse,
          flagship,
          eager,
        }) => (
          <motion.section
            key={product.slug}
            id={product.slug}
            className={`product-story${flagship ? ' product-story-flagship' : ''}`}
            aria-labelledby={`${product.slug}-heading`}
            {...sectionMotion}
          >
            <div className={`product-spread${reverse ? ' product-spread--reverse' : ''}`}>
              <figure className="product-media-col">
                <ImageWrapper
                  {...photo}
                  loading={eager ? 'eager' : 'lazy'}
                  fetchPriority={eager ? 'high' : undefined}
                  interactive
                  reveal
                  revealStyle="mosaic"
                  mosaicDirection={mosaicDirection}
                  radius="md"
                />
              </figure>

              <div className="product-details-col">
                <motion.p className="product-story-meta" variants={storyFadeUp(0.02)}>
                  <span>{product.name}</span>
                  <span aria-hidden="true">·</span>
                  <span className="product-story-built">{product.builtFor}</span>
                </motion.p>

                <RevealHeading
                  as="h2"
                  id={`${product.slug}-heading`}
                  className="product-story-title"
                  lines={headingLines}
                />

                <motion.p className="product-story-copy" variants={storyFadeUp(0.14)}>
                  {copy}
                </motion.p>

                {workflow}

                <motion.div className="product-story-actions" variants={storyFadeUp(0.36)}>
                  <Link
                    to={`/contact?intent=demo&product=${product.slug}`}
                    state={{ source: '/products' }}
                    className="product-demo-btn"
                  >
                    <ActionLabel sweep="solid">{primaryLabel}</ActionLabel>
                  </Link>
                  {secondaryLink && (
                    <a
                      href={secondaryLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="product-secondary-link"
                    >
                      <ActionLabel sweep="outline">{secondaryLink.label}</ActionLabel>
                    </a>
                  )}
                </motion.div>
              </div>
            </div>
          </motion.section>
        ))}
      </div>
    </PageWrapper>
  )
}
