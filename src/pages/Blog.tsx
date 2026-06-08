import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock, Search, Sparkles } from "lucide-react";
import Footer from "@/components/Footer";
import NavbarLanding from "@/components/NavbarLanding";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { blogArticles } from "@/lib/blog";
import { useEffect } from "react";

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

const Blog = () => {
  useEffect(() => {
    const title = "Content Magic Lab Blog | AI Content Creation and SEO Guides";
    const description =
      "Read practical guides on AI content generation, YouTube scripts, Instagram captions, SEO blogs, hooks, hashtags, and content marketing workflows.";

    document.title = title;
    setMetaTag("description", description);
    setMetaTag(
      "keywords",
      "AI content creation blog, AI content generator guides, YouTube script generator, Instagram caption generator, SEO content writing, content marketing blog",
    );
    setMetaTag("og:title", title, "property");
    setMetaTag("og:description", description, "property");
    setMetaTag("og:type", "website", "property");
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <NavbarLanding />

      <main>
        <section className="border-b border-border/70 bg-secondary/35 px-4 py-16 lg:py-20">
          <div className="container mx-auto max-w-5xl text-center">
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background px-3 py-1 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              AI content creation resources
            </div>
            <h1 className="text-4xl font-bold tracking-normal md:text-5xl">
              Blog guides for creators, marketers, and SaaS growth.
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-muted-foreground">
              Learn how to use AI content generators, YouTube script tools,
              Instagram caption workflows, SEO blog planning, and social media
              repurposing to publish better content more consistently.
            </p>
          </div>
        </section>

        <section className="px-4 py-14">
          <div className="container mx-auto grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="grid gap-6">
              {blogArticles.map((article) => (
                <Card
                  key={article.slug}
                  className="landing-card-hover overflow-hidden border-border/80"
                >
                  <CardContent className="p-0">
                    <Link
                      to={`/blog/${article.slug}`}
                      className="grid gap-0 md:grid-cols-[0.82fr_1.18fr]"
                    >
                      <div className="flex min-h-56 items-center justify-center bg-[linear-gradient(135deg,hsl(var(--primary)/0.16),hsl(190_75%_52%/0.12),hsl(220_70%_55%/0.12))] p-8">
                        <div className="rounded-lg border border-white/50 bg-background/70 p-5 shadow-lg backdrop-blur dark:border-white/10">
                          <p className="text-sm font-semibold text-primary">
                            {article.keyword}
                          </p>
                          <p className="mt-3 text-2xl font-bold leading-tight">
                            {article.category}
                          </p>
                        </div>
                      </div>
                      <div className="p-6 md:p-8">
                        <div className="mb-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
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
                        <h2 className="text-2xl font-bold tracking-normal">
                          {article.title}
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-muted-foreground">
                          {article.description}
                        </p>
                        <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                          Read article
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            <aside className="h-fit rounded-lg border border-border bg-card p-6 shadow-sm lg:sticky lg:top-24">
              <Search className="mb-4 h-6 w-6 text-primary" />
              <h2 className="text-lg font-semibold">Build your content engine</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Use these guides with Content Magic Lab to turn topics into
                scripts, captions, blogs, threads, hooks, hashtags, and
                newsletters.
              </p>
              <Button asChild variant="hero" className="mt-5 w-full">
                <Link to="/content-generator">Try the generator</Link>
              </Button>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
