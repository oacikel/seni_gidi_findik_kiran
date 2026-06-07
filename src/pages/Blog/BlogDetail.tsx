import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { useAppDispatch } from '../../hooks/useAppDispatch'
import { useAppSelector } from '../../hooks/useAppSelector'
import { fetchPostRequest } from '../../features/blog/blogSlice'
import { selectCurrentPost, selectBlogStatus } from '../../features/blog/blogSelectors'
import { PageWrapper } from '../../components/layout/PageWrapper/PageWrapper'
import styles from './BlogDetail.module.css'

export const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>()
  const dispatch = useAppDispatch()
  const post = useAppSelector(selectCurrentPost)
  const status = useAppSelector(selectBlogStatus)

  useEffect(() => {
    if (slug) dispatch(fetchPostRequest(slug))
  }, [dispatch, slug])

  return (
    <div className={styles.page}>
      <PageWrapper>
        <Link to="/blog" className={styles.back}>← Blog</Link>

        {status === 'loading' && (
          <p style={{ opacity: 0.4, fontSize: '0.875rem' }}>Yükleniyor…</p>
        )}

        {status === 'failed' && (
          <p className={styles.notFound}>Yazı bulunamadı.</p>
        )}

        {status === 'succeeded' && post && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {post.coverUrl && (
              <div className={styles.cover}>
                <img src={post.coverUrl} alt={post.title} className={styles.coverImg} />
              </div>
            )}
            <div className={styles.meta}>
              <time className={styles.date} dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })}
              </time>
            </div>
            <h1 className={styles.heading}>{post.title}</h1>
            <div className={styles.prose}>
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
          </motion.article>
        )}
      </PageWrapper>
    </div>
  )
}
