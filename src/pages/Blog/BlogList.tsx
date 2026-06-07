import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAppDispatch } from '../../hooks/useAppDispatch'
import { useAppSelector } from '../../hooks/useAppSelector'
import { fetchPostsRequest } from '../../features/blog/blogSlice'
import { selectPosts, selectBlogStatus } from '../../features/blog/blogSelectors'
import { BlogCard } from '../../components/BlogCard/BlogCard'
import { PageWrapper } from '../../components/layout/PageWrapper/PageWrapper'
import styles from './BlogList.module.css'

export const BlogList = () => {
  const dispatch = useAppDispatch()
  const posts = useAppSelector(selectPosts)
  const status = useAppSelector(selectBlogStatus)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchPostsRequest())
  }, [dispatch, status])

  return (
    <div className={styles.page}>
      <PageWrapper>
        <motion.h1
          className={styles.heading}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          Blog
        </motion.h1>
        {status === 'loading' ? (
          <p style={{ opacity: 0.4, fontSize: '0.875rem' }}>Yükleniyor…</p>
        ) : (
          <div className={styles.grid}>
            {posts.map(post => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </PageWrapper>
    </div>
  )
}
