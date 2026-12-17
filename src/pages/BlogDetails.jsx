import React from "react";
import { Link } from "react-router-dom";
import { blogPosts, getBlogPost, readTime, services } from "../Data";
import { bookingLink, useQueryId } from "../utils/useQuery";
import usePageTitle from "../utils/usePageTitle";
import { ArrowRightIcon } from "../components/Icons";
import { NotFoundState, PageHero } from "../components/Sections";

const BlogDetails = () => {
  const { id } = useQueryId();
  // Old links to /blog-details had no id, so they open the first post.
  const post = id ? getBlogPost(id) : blogPosts[0];
  usePageTitle(post?.title);

  if (!post) {
    return <NotFoundState text="This article doesn't exist. Have a look at our other articles on the blog." />;
  }

  const service = services.find((item) => item.title === post.category);
  const more = blogPosts.filter((item) => item.id !== post.id).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Blog", to: "/blog" }, { label: post.category }]}
        title={post.title}
        lead={`${post.category} · ${readTime(post)} min read`}
      />

      <article className="container article" style={{ paddingBottom: 72 }}>
        <div className="article-cover">
          <img src={post.img} alt="" />
        </div>
        <div className="article-body">
          {post.sections.map((section, index) => (
            <React.Fragment key={section.heading || index}>
              {section.heading && <h2>{section.heading}</h2>}
              {(section.paragraphs || []).map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="article-cta">
          <strong>Need a hand with this?</strong>
          <Link className="btn btn-primary" to={bookingLink(service?.id)}>
            {service ? `Book ${/^[aeiou]/i.test(service.title) ? "an" : "a"} ${service.title.toLowerCase()}` : "Book a visit"}
          </Link>
        </div>
      </article>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">More articles</h2>
            <Link className="btn btn-outline" to="/blog">
              All articles
            </Link>
          </div>
          <div className="blog-grid">
            {more.map((item) => (
              <Link key={item.id} to={`/blog-details?${item.id}`} className="blog-card">
                <div className="blog-card-media">
                  <img src={item.img} alt="" loading="lazy" />
                </div>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span className="tag">{item.category}</span>
                    <span>{readTime(item)} min read</span>
                  </div>
                  <h3>{item.title}</h3>
                  <span className="read-more">
                    Read article <ArrowRightIcon size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetails;
