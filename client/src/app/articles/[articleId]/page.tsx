interface ArticlePageProps {
  params: { articleId: string };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  return (
    <>
      <h2>Article {params.articleId}</h2>
      <p>This is the content of article {params.articleId}.</p>
    </>
  );
}
