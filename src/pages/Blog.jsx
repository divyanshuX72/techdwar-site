import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { latestPosts } from '@/data/blog'
import { blogStories } from '@/data/blogStories'
import PageWrapper from '@/components/layout/PageWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import ImageWrapper from '@/components/ui/ImageWrapper'
import ActionLabel from '@/components/ui/ActionLabel'
import '@/styles/blog-page.css'

function StoryDialog({ post, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.documentElement.style.overflow
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.documentElement.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog ref={dialogRef} className="blog-dialog" aria-labelledby="story-title"
      data-lenis-prevent="" onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="blog-dialog-header">
        <span>TechDwar journal</span>
        <button ref={closeRef} className="blog-dialog-close" type="button" onClick={onClose} aria-label="Close story">
          <X size={21} aria-hidden="true" />
        </button>
      </div>
      <article className="blog-dialog-story">
        <p className="blog-meta"><span>{post.category}</span>{post.date && <time dateTime={post.date}>{post.date}</time>}</p>
        <h2 id="story-title">{post.title}</h2>
        <img className="blog-dialog-image" src={post.coverImage} alt="" />
        {blogStories[post.slug].map(section => (
          <section key={section.heading} className="blog-story-section">
            <h3>{section.heading}</h3>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
      </article>
    </dialog>
  )
}

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState(null)
  const openerRef = useRef(null)

  function openStory(post, event) {
    openerRef.current = event.currentTarget
    setSelectedPost(post)
  }

  function closeStory() {
    setSelectedPost(null)
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }))
  }

  return (
    <PageWrapper title="Blog" description="TechDwar notes on software development, product design and business automation." initial={false}>
      <section className="blog-page container-max" aria-labelledby="blog-title">
        <header className="blog-intro">
          <p className="blog-eyebrow">TechDwar journal</p>
          <RevealHeading id="blog-title">Ideas for better work.</RevealHeading>
          <p>Thoughts on software, design and the work behind them.</p>
        </header>
        <div className="blog-grid">
          {latestPosts.map((post, index) => (
            <article className={index === 0 ? 'blog-article blog-featured' : 'blog-article'} key={post.slug} id={post.slug}>
              <ImageWrapper src={post.coverImage} alt="" interactive reveal revealStyle="mosaic" className="blog-photo" />
              <div className="blog-article-copy">
                <p className="blog-meta"><span>{post.category}</span>{post.date && <time dateTime={post.date}>{post.date}</time>}</p>
                <h2>{post.title}</h2>
                <p className="blog-content">{blogStories[post.slug][0].paragraphs[0]}</p>
                {post.tags && post.tags.length > 0 && (
                  <div className="blog-tags">
                    {post.tags.map(tag => <span key={tag} className="blog-tag">{tag}</span>)}
                  </div>
                )}
                <div className="blog-read-action">
                  <button className="blog-read-button" type="button" onClick={event => openStory(post, event)}
                    aria-label={`Read story: ${post.title}`} aria-haspopup="dialog">
                    <ActionLabel sweep="solid">Read story</ActionLabel>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      {selectedPost && <StoryDialog post={selectedPost} onClose={closeStory} />}
    </PageWrapper>
  )
}
