import { useNavigate } from "react-router-dom";
import {
  HiOutlineBookmark,
  HiOutlineEllipsisHorizontal,
} from "react-icons/hi2";

function ArticleCard({ article }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() =>
        navigate(`/${article.username}/${article.slug}`)
      }
      className="block border-b py-8 cursor-pointer"
    >
      <div className="flex justify-between gap-8">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm">
            <img
              src={article.photo_profile}
              alt=""
              className="w-6 h-6 rounded-full"
            />

            <span>{article.fullname}</span>

            <span className="text-gray-500">
              · {article.date}
            </span>
          </div>

          <h2 className="text-3xl font-bold mt-3">
            {article.title}
          </h2>

          <p className="text-gray-600 mt-2 line-clamp-2">
            {article.body}
          </p>

          <div className="flex items-center justify-between mt-5">
            <span className="text-sm text-gray-500">
              5 min read
            </span>

            <div className="flex items-center gap-4">
              <HiOutlineBookmark
                size={20}
                className="text-gray-500"
              />

              <HiOutlineEllipsisHorizontal
                size={20}
                className="text-gray-500"
              />
            </div>
          </div>
        </div>

        <img
          src={article.thumbnail}
          alt=""
          className="w-44 h-28 object-cover"
        />
      </div>
    </div>
  );
}

export default ArticleCard;