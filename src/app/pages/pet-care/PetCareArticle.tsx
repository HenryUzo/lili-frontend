import { PetCareFormattedText } from "../../components/pet-care/PetCareFormattedText";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ChevronDown, Home, ListChecks, ShieldCheck } from "lucide-react";
import Seo from "../../components/seo/Seo";
import { ROUTE } from "../../../router";
import {
  ArticleChecklist,
  ArticleBreadcrumbs,
  ArticleMeta,
  AuthorReviewerProfile,
  DecorativeAnnotation,
  InlineServiceCTA,
  MedicalDisclaimer,
  NotebookInfoCard,
  NewsletterModule,
  PetCareEmptyState,
  RelatedArticleCard,
  ReviewerBadge,
  UrgentWarningBox,
  VetTipCard,
} from "../../components/pet-care";
import {
  getArticleBySlug,
  getRelatedArticles,
  isMedicallyReviewed,
  usePublishedPetCareContent,
} from "../../../data/pet-care-articles";
import {
  buildArticleFaqStructuredData,
  buildArticleStructuredData,
  buildPetCareBreadcrumbStructuredData,
} from "../../../data/pet-care-seo";
import {
  trackPetCareArticleView,
  trackPetCareCategoryClick,
  trackPetCareRelatedArticleClick,
  usePetCareArticleScrollDepth,
} from "../../../lib/pet-care-analytics";
import images from "../../assests/images";

export function PetCareArticle() {
  const articleContentLoaded = usePublishedPetCareContent();
  const { articleSlug } = useParams();
  const article = getArticleBySlug(articleSlug);
  const articleAnalyticsContext = {
    article_slug: article?.slug ?? articleSlug ?? "unknown",
    article_category: article?.categorySlug ?? "unknown",
  };
  const articleContentRef = usePetCareArticleScrollDepth(articleAnalyticsContext);

  useEffect(() => {
    if (!article) return;

    trackPetCareArticleView({
      article_slug: article.slug,
      article_category: article.categorySlug,
      article_author_id: article.author.id,
      article_reviewer_id: article.reviewerId,
    });
  }, [article]);

  if (!article && !articleContentLoaded) {
    return (
      <main
        className="bg-[#F7FAF2] px-4 py-20 md:px-8 xl:px-12"
        aria-busy="true"
      >
        <Seo
          title="Pet Care Library | Lili Veterinary Hospital"
          description="Loading the requested pet care article."
          path={`/pet-care/${articleSlug ?? ""}`}
          noIndex
        />
        <div className="mx-auto max-w-[960px]">
          <p role="status" aria-live="polite" className="text-center text-lg text-[#53635A]">
            Loading article…
          </p>
        </div>
      </main>
    );
  }

  if (!article) {
    return (
      <main className="bg-[#F7FAF2] px-4 py-20 md:px-8 xl:px-12">
        <Seo
          title="Pet Care Article Not Found | Lili Veterinary Hospital"
          description="The requested pet care article could not be found."
          path={`/pet-care/${articleSlug ?? ""}`}
          noIndex
        />
        <div className="mx-auto max-w-[960px]">
          <PetCareEmptyState
            title="We couldn't find that article."
            text="Browse all articles or choose another topic from the Pet Care Library."
          />
        </div>
      </main>
    );
  }

  const relatedArticles = getRelatedArticles(article);
  const medicallyReviewed = isMedicallyReviewed(article);
  const structuredData = [
    buildArticleStructuredData(article),
    buildPetCareBreadcrumbStructuredData([
      { name: "Home", path: "/" },
      { name: "Pet Care Library", path: "/pet-care" },
      {
        name: article.category.label,
        path: `/pet-care/category/${article.categorySlug}`,
      },
      { name: article.title, path: `/pet-care/${article.slug}` },
    ]),
    buildArticleFaqStructuredData(article),
  ].filter((item): item is Record<string, unknown> => Boolean(item));

  return (
    <main className="bg-[#F7FAF2] text-[#073D2A]">
      <Seo
        title={article.seoTitle}
        description={article.seoDescription}
        path={`/pet-care/${article.slug}`}
        image={article.heroImage}
        type="article"
        publishedTime={article.publishedAt}
        modifiedTime={article.updatedAt}
        author={article.author.name}
        structuredData={structuredData}
      />

      <article>
        <header className="relative overflow-hidden bg-[#F2F7EE] px-4 py-14 md:px-8 lg:py-20 xl:px-12">
          <div className="absolute -right-24 top-16 h-80 w-80 rounded-full bg-[#D6EBAE]" aria-hidden="true" />
          <div className="mx-auto max-w-[1180px] space-y-8">
            <ArticleBreadcrumbs
              items={[
                { label: "Pet Care Library", to: "/pet-care" },
                {
                  label: article.category.label,
                  to: `/pet-care/category/${article.categorySlug}`,
                },
                { label: article.title },
              ]}
            />
            <div className="relative space-y-10 lg:space-y-12">
              <div className="max-w-[980px] space-y-6">
              <Link
                to={`/pet-care/category/${article.categorySlug}`}
                onClick={() =>
                  trackPetCareCategoryClick({
                    article_category: article.categorySlug,
                    cta_location: "pet_care_article_header",
                  })
                }
                className="inline-flex rounded-full bg-[#E9F7DE] px-4 py-2 text-sm font-bold text-[#006838] transition hover:bg-[#DDF1CD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006838]"
              >
                {article.category.label}
              </Link>
              <h1 className="text-5xl font-bold leading-[1.02] text-[#073D2A] md:text-7xl">
                {article.title}
              </h1>
              <p className="font-queen text-4xl leading-none text-[#ED1C24]">
                Calm answers for pet parents
              </p>
              <p className="max-w-4xl text-xl leading-9 text-[#53635A]">
                {article.summary}
              </p>
              <ArticleMeta
                author={article.author.name}
                reviewer={
                  medicallyReviewed && article.reviewer
                    ? `${article.reviewer.name}, ${article.reviewer.credentials}`
                    : undefined
                }
                publishedAt={article.publishedAt}
                reviewedAt={article.reviewedAt}
                readingTime={article.readingTime}
              />
              {medicallyReviewed && article.reviewer && (
                <ReviewerBadge reviewer={article.reviewer} reviewedAt={article.reviewedAt} />
              )}
              </div>
              <div className="relative mx-auto min-h-[360px] w-full max-w-[900px] sm:min-h-[480px]">
                <div className="absolute left-0 top-6 h-52 w-52 rounded-full bg-[#D6EBAE] sm:left-6 sm:top-8 sm:h-80 sm:w-80" aria-hidden="true" />
                <div className="absolute right-0 top-20 h-32 w-32 rounded-full bg-[#FFE066] sm:right-8 sm:h-52 sm:w-52" aria-hidden="true" />
                <div className="absolute left-1/2 top-1/2 z-10 w-[min(94vw,760px)] -translate-x-1/2 -translate-y-1/2 rotate-[2deg] rounded-[32px] border-[10px] border-white bg-white p-2 sm:rounded-[42px] sm:border-[12px] sm:p-3">
                  <img
                    src={article.heroImage}
                    alt={article.heroImageAlt}
                    className="aspect-[16/9] w-full rounded-[24px] object-cover sm:rounded-[30px]"
                  />
                </div>
                <DecorativeAnnotation className="absolute left-0 top-0 z-20 sm:top-8">
                  Vet reviewed
                </DecorativeAnnotation>
                <div className="absolute right-0 top-0 z-20 rotate-6 rounded-full border-4 border-white bg-[#FFFDF6] p-3 text-center sm:p-5">
                  <ShieldCheck className="mx-auto h-7 w-7 text-[#006838]" aria-hidden="true" />
                  <p className="mt-2 max-w-[120px] text-sm font-black uppercase leading-4 text-[#073D2A]">
                    Reviewed guide
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="px-4 pb-20 md:px-8 xl:px-12">
          <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="sticky top-28 rotate-[-1deg] rounded-[28px] border-2 border-white bg-[#FFFDF6] p-5">
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-[#008F49]">
                  <ListChecks className="h-4 w-4" aria-hidden="true" />
                  On this page
                </div>
                <nav className="mt-4 space-y-2" aria-label="Article table of contents">
                  {article.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-[#53635A] transition hover:bg-[#F2F8EA] hover:text-[#006838] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006838]"
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
            <div ref={articleContentRef} className="min-w-0 space-y-20">
              <details className="rounded-[24px] border border-[#D8E8CE] bg-white p-4 lg:hidden">
                <summary className="cursor-pointer font-bold text-[#073D2A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006838]">
                  On this page
                </summary>
                <nav
                  className="mt-3 flex snap-x gap-2 overflow-x-auto pb-2"
                  aria-label="Article table of contents"
                >
                  {article.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="snap-start whitespace-nowrap rounded-full border border-[#CFE8BC] px-4 py-2 text-sm font-bold text-[#006838]"
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
              </details>

              <UrgentWarningBox>
                If your pet is struggling to breathe, unconscious, having uncontrolled
                seizures, experiencing severe trauma, or showing another critical
                emergency, call immediately or go to the nearest emergency animal hospital.
              </UrgentWarningBox>

              {article.sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 space-y-5"
                >
                  <h2 className="text-3xl font-bold leading-tight text-[#073D2A] md:text-4xl">
                    {section.title}
                  </h2>
                  {section.type === "IMAGE" && section.imageUrl ? (
                    <figure>
                      <img
                        src={section.imageUrl}
                        alt={section.imageAlt ?? ""}
                        className="max-h-[680px] w-full rounded-lg object-cover"
                        loading="lazy"
                      />
                      {section.caption ? (
                        <figcaption className="mt-3 text-sm leading-6 text-[#66786F]">
                          {section.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  ) : (
                    section.content.map((paragraph) => (
                      <div key={paragraph} className="text-lg leading-9 text-[#384A40]">
                        <PetCareFormattedText value={paragraph} />
                      </div>
                    ))
                  )}
                  {section.bullets && (
                    <NotebookInfoCard title="Signs to watch" tone="gold">
                      <ArticleChecklist items={section.bullets} />
                    </NotebookInfoCard>
                  )}
                  {index === 1 && (
                    <InlineServiceCTA
                      servicePath={article.relatedService.path}
                      serviceLabel={article.relatedService.title}
                      articleSlug={article.slug}
                      articleCategory={article.categorySlug}
                      ctaLocation="pet_care_article_inline"
                    />
                  )}
                  {index === 2 && medicallyReviewed && article.reviewer && (
                    <VetTipCard
                      reviewer={article.reviewer}
                      quote="A symptom video, timeline, and medication list can make the visit more useful."
                    />
                  )}
                </section>
              ))}

              <NotebookInfoCard title="Key takeaways">
                <ArticleChecklist items={article.keyTakeaways} />
              </NotebookInfoCard>

              <NotebookInfoCard title="What you can monitor at home">
                <ArticleChecklist items={article.monitorAtHome} />
              </NotebookInfoCard>

              <section className="relative overflow-hidden rounded-[32px] bg-[#343936] px-5 py-10 md:rounded-[40px] md:px-10 md:py-14">
                <img src={images.cozyPet} alt="" aria-hidden="true" className="absolute -right-20 -bottom-24 hidden w-96 opacity-10 lg:block" />
                <div className="relative max-w-3xl">
                  <p className="font-queen text-4xl text-[#FF706D]">
                  Frequently Asked Questions
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
                  Frequently asked questions
                  </h2>
                </div>
                <div className="relative mt-8 grid gap-3">
                  {article.faqs.map((faq, index) => (
                    <details
                      key={faq.question}
                      className="group rounded-[20px] border border-white/20 bg-[#F7FAF2] px-5 py-1 md:px-6"
                    >
                      <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-lg font-bold text-[#073D2A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF706D] [&::-webkit-details-marker]:hidden">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D6EBAE] text-xs font-black text-[#006838]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1">{faq.question}</span>
                        <ChevronDown className="h-5 w-5 shrink-0 text-[#006838] transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <p className="border-t border-[#D8E8CE] pb-5 pt-4 leading-7 text-[#53635A]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <InlineServiceCTA
                title={`Related service: ${article.relatedService.title}`}
                text="If this topic matches what you are seeing at home, the related service page can help you understand how Lili Vet supports that care need."
                servicePath={article.relatedService.path}
                serviceLabel={`Visit ${article.relatedService.title}`}
                articleSlug={article.slug}
                articleCategory={article.categorySlug}
                ctaLocation="pet_care_article_related_service"
              />

              {/microchip|lost[-_](?:pet|dog|cat)|boarding/i.test(article.slug) &&
                article.relatedService.path !== ROUTE.microchipping && (
                  <InlineServiceCTA
                    title="Learn about pet microchipping"
                    text="A registered microchip can help a finder contact you if your pet goes missing. Keep your registry contact details current."
                    servicePath={ROUTE.microchipping}
                    serviceLabel="View Microchipping Care"
                    articleSlug={article.slug}
                    articleCategory={article.categorySlug}
                    ctaLocation="pet_care_article_microchipping"
                  />
                )}

              <section className="space-y-5">
                <h2 className="text-3xl font-bold text-[#073D2A]">Related articles</h2>
                <div className="grid gap-4">
                  {relatedArticles.map((relatedArticle) => (
                    <RelatedArticleCard
                      key={relatedArticle.id}
                      article={relatedArticle}
                      onArticleClick={(clickedArticle) =>
                        trackPetCareRelatedArticleClick({
                          article_slug: article.slug,
                          related_article_slug: clickedArticle.slug,
                          cta_location: "pet_care_article_related_articles",
                        })
                      }
                    />
                  ))}
                </div>
              </section>

              <div className="space-y-8">
                <AuthorReviewerProfile author={article.author} reviewer={article.reviewer} />
                <MedicalDisclaimer />

                <section className="rounded-[24px] border border-[#D8E8CE] bg-white p-6">
                  <h2 className="text-2xl font-bold text-[#073D2A]">References</h2>
                  <ul className="mt-4 grid gap-2 text-sm leading-6 text-[#53635A]">
                    {article.references.map((reference) => (
                      <li key={reference.label}>
                        {reference.url ? (
                          <a
                            href={reference.url}
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-[#006838] underline-offset-4 hover:underline"
                          >
                            {reference.label}
                          </a>
                        ) : (
                          reference.label
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <NewsletterModule />

              <Link
                to="/pet-care"
                className="inline-flex items-center gap-2 rounded-full font-bold text-[#006838] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006838]"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                Back to Pet Care Library
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
