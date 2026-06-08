import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Check, Clock, Sparkles } from "lucide-react";
import Footer from "@/components/Footer";
import NavbarLanding from "@/components/NavbarLanding";
import NotFound from "@/pages/NotFound";
import { Button } from "@/components/ui/button";
import { blogArticles, getArticleBySlug } from "@/lib/blog";

const setMetaTag = (name: string, content: string, attribute = "name") => {
  let tag = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${name}"]`,
  );

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
};

const BlogPost = () => {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  useEffect(() => {
    if (!article) return;

    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/blog/${article.slug}`
        : `/blog/${article.slug}`;

    document.title = `${article.title} | Content Magic Lab`;
    setMetaTag("description", article.description);
    setMetaTag(
      "keywords",
      `${article.keyword}, AI content generator, content creation tool, content marketing`,
    );
    setMetaTag("og:title", article.title, "property");
    setMetaTag("og:description", article.description, "property");
    setMetaTag("og:type", "article", "property");
    setMetaTag("og:url", url, "property");
    setMetaTag("twitter:card", "summary_large_image");
    setMetaTag("twitter:title", article.title);
    setMetaTag("twitter:description", article.description);

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      datePublished: article.publishedAt,
      dateModified: article.publishedAt,
      author: {
        "@type": "Organization",
        name: "Content Magic Lab",
      },
      publisher: {
        "@type": "Organization",
        name: "Content Magic Lab",
        logo: {
          "@type": "ImageObject",
          url:
            typeof window !== "undefined"
              ? `${window.location.origin}/logo.png`
              : "/logo.png",
        },
      },
      mainEntityOfPage: url,
    };

    let script = document.getElementById("content-magic-lab-blog-schema");
    if (!script) {
      script = document.createElement("script");
      script.id = "content-magic-lab-blog-schema";
      script.setAttribute("type", "application/ld+json");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }, [article]);

  if (!article) return <NotFound />;

  const relatedArticles = blogArticles.filter(
    (item) => item.slug !== article.slug,
  );

  return (
    <div className="min-h-screen bg-background">
      <NavbarLanding />

      <main>
        <article>
          <header className="border-b border-border/70 bg-secondary/30 px-4 py-12 lg:py-16">
            <div className="container mx-auto max-w-6xl">
              <Link
                to="/blog"
                className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to blog
              </Link>

              <div className="mb-5 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">
                  {article.category}
                </span>
                <span className="flex items-center gap-1">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {new Date(article.publishedAt).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </div>

              <h1 className="text-4xl font-bold leading-tight tracking-normal md:text-5xl">
                {article.title}
              </h1>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                {article.hero}
              </p>
            </div>
          </header>

          <div className="px-4 py-12">
            <div className="container mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_320px]">
              <div className="min-w-0 rounded-lg border border-border bg-card p-6 shadow-sm md:p-10">
                <div className="space-y-5 text-base leading-8 text-muted-foreground">
                  {article.intro.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 space-y-10">
                  {article.sections.map((section) => (
                    <section key={section.heading}>
                      <h2 className="text-2xl font-bold tracking-normal text-foreground">
                        {section.heading}
                      </h2>
                      <div className="mt-4 space-y-4 text-base leading-8 text-muted-foreground">
                        {section.body.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                      {section.bullets && (
                        <ul className="mt-5 space-y-3">
                          {section.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex gap-3 text-sm leading-6 text-muted-foreground"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                </div>

                <section className="mt-12 rounded-lg border border-primary/20 bg-primary/5 p-6">
                  <Sparkles className="mb-4 h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold tracking-normal">
                    Create this content faster
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Use Content Magic Lab to generate content ideas, hooks,
                    scripts, captions, blog outlines, hashtags, and newsletters
                    from a single topic.
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <Button asChild variant="hero">
                      <Link to="/content-generator">Try content generator</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/pricing">View pricing</Link>
                    </Button>
                  </div>
                </section>

                <section className="mt-12">
                  <h2 className="text-2xl font-bold tracking-normal">FAQ</h2>
                  <div className="mt-5 space-y-4">
                    {article.faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="rounded-lg border border-border bg-background p-5"
                      >
                        <h3 className="font-semibold">{faq.question}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="h-fit space-y-5 lg:sticky lg:top-24">
                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <p className="text-sm font-semibold text-primary">
                    Primary keyword
                  </p>
                  <p className="mt-2 text-lg font-bold">{article.keyword}</p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    This article targets a specific search intent while linking
                    readers back to the core SaaS product.
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <h2 className="font-semibold">Related articles</h2>
                  <div className="mt-4 space-y-4">
                    {relatedArticles.map((related) => (
                      <Link
                        key={related.slug}
                        to={`/blog/${related.slug}`}
                        className="block rounded-md border border-border p-3 text-sm transition hover:border-primary/40 hover:bg-primary/5"
                      >
                        <span className="font-medium">{related.title}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {related.readTime}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
