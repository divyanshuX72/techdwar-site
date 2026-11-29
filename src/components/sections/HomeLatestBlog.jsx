import { Link } from 'react-router-dom'
import ImageWrapper from '@/components/ui/ImageWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import ActionLabel from '@/components/ui/ActionLabel'
import { latestPosts } from '@/data/blog'

export default function HomeLatestBlog() {
  return (
    <section className="container-max home-latest" aria-labelledby="latest-title">
      <header>
        <RevealHeading as="h2" id="latest-title">Latest Blog</RevealHeading>
      </header>
      <div className="latest-grid">
        {latestPosts.slice(0, 2).map(post => (
          <article key={post.id}>
            <Link data-photo-card to={'/blog#' + post.slug} aria-labelledby={'latest-' + post.slug}>
              <ImageWrapper src={post.coverImage} alt="" className="latest-photo" interactive reveal />
              <time dateTime={post.date}>{post.date}</time>
              <h3 id={'latest-' + post.slug}>{post.title}</h3>
            </Link>
          </article>
        ))}
      </div>
      <div className="latest-more"><Link className="home-text-link" to="/blog"><ActionLabel sweep="outline">All posts</ActionLabel></Link></div>
    </section>
  )
}
