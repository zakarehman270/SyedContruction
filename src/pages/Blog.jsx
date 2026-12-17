import React from "react";
import { Link } from "react-router-dom";
import { blogPosts, readTime } from "../Data";
import usePageTitle from "../utils/usePageTitle";
import { CtaBand, PageHero } from "../components/Sections";
import { ArrowRightIcon } from "../components/Icons";

const PostMeta = ({ post }) => (
  <div className="blog-meta">
    <span className="tag">{post.category}</span>
    <span>{readTime(post)} min read</span>
  </div>
);

const Blog = () => {
  usePageTitle("Blog");
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Blog" }]}
        title="Tips for a well-kept home"
        lead="Simple advice from our carpenters, electricians, plumbers and handymen."
      />

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="container" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <Link to={`/blog-details?${featured.id}`} className="blog-card blog-feature">
            <div className="blog-card-media">
              <img src={featured.img} alt="" />
            </div>
            <div className="blog-card-body">
              <PostMeta post={featured} />
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <span className="read-more">
                Read article <ArrowRightIcon size={16} />
              </span>
            </div>
          </Link>

          <div className="blog-grid">
            {rest.map((post) => (
              <Link key={post.id} to={`/blog-details?${post.id}`} className="blog-card">
                <div className="blog-card-media">
                  <img src={post.img} alt="" loading="lazy" />
                </div>
                <div className="blog-card-body">
                  <PostMeta post={post} />
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <span className="read-more">
                    Read article <ArrowRightIcon size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default Blog;
