import Link from "next/link";

export default function ArticlesPage() {
  const articles = [
    { id: 1, title: "My first article" },
    { id: 2, title: "My second article" },
    { id: 3, title: "My third article" },
  ];

  return (
    <>
      <h2>Articles</h2>
      <ul>
        {articles.map((a) => (
          <li key={a.id}>
            <Link href={`/articles/${a.id}`}>{a.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
