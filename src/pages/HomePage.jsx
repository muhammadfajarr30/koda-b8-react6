import articles from "../data/articles.json";
import Navbar from "../components/Navbar";
import ArticleCard from "../components/ArticleCard";

function HomePage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <Navbar />

      <main className="max-w-5xl mx-auto">
        <div className="h-52 bg-gray-800 mt-5 rounded-sm"></div>

        <div className="mt-10">
          <h1 className="text-6xl font-bold">
            Fahrul Septiana
          </h1>

          <div className="flex gap-8 mt-8 border-b">
            <button className="pb-4 border-b border-black">
              Home
            </button>

            <button className="pb-4 text-gray-500">
              Activity
            </button>

            <button className="pb-4 text-gray-500">
              About
            </button>
          </div>
        </div>

        <section className="mt-8">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
            />
          ))}
        </section>
       
      </main>
    </div>
  );
}

export default HomePage;