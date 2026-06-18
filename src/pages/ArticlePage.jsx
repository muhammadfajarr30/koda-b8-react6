import { useParams } from "react-router-dom";
import articles from "../data/articles.json";
import Navbar from "../components/Navbar";
import {
  HiOutlineBookmark,
  HiOutlineHandThumbUp,
  HiOutlineShare,
} from "react-icons/hi2";

function ArticlePage() {
  const { username, slug } = useParams();

  const article = articles.find(
    (item) =>
      item.username === username &&
      item.slug === slug
  );

  if (!article) {
    return (
      <>
        <Navbar />
        <div className="max-w-5xl mx-auto py-20">
          <h1 className="text-4xl font-bold">
            Article Not Found
          </h1>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto py-10">
        <h1 className="text-5xl font-bold leading-tight">
          {article.title}
        </h1>
        <div className="flex items-center gap-4 mt-8">
          <div>
            <h3 className="font-semibold">
              {article.fullname}
            </h3>
            <p className="text-sm text-gray-500">
              @{article.username} · {article.date}
            </p>
          </div>
        </div>

        <div className="flex justify-between items-center py-4 mt-6 border-y">
          <div className="flex gap-6">
            <button>
              <HiOutlineHandThumbUp size={22} />
            </button>

            <button>
              <HiOutlineBookmark size={22} />
            </button>
          </div>

          <button>
            <HiOutlineShare size={22} />
          </button>
        </div>

        <img
          src={article.thumbnail}
          alt={article.title}
          className="w-full h-112.5 object-cover rounded-lg mt-8"
        />

        <article className="max-w-3xl mx-auto mt-12">
          <p className="text-xl leading-10 text-gray-800 whitespace-pre-line">
            {article.body}  
          </p>
        </article>
      </main>
    </>
  );
}

export default ArticlePage;