import { Link } from 'react-router-dom'
import { BlogPost } from '../../types/blog'
import styles from './BlogCard.module.css'

interface BlogCardProps {
  post: BlogPost
}

export const BlogCard = ({ post }: BlogCardProps) => (
  <Link to={`/blog/${post.slug}`} className={styles.card}>
    <div className={styles.cover}>
      {post.coverUrl
        ? <img src={post.coverUrl} alt={post.title} className={styles.coverImg} loading="lazy" />
        : <div className={styles.coverPlaceholder}>Kapak fotoğrafı</div>}
    </div>
    <time className={styles.date} dateTime={post.date}>
      {new Date(post.date).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })}
    </time>
    <h2 className={styles.title}>{post.title}</h2>
    <p className={styles.excerpt}>{post.excerpt}</p>
    <span className={styles.readMore}>Devamını oku →</span>
  </Link>
)
