import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { FcLike } from "react-icons/fc";
import { FaRegThumbsUp } from "react-icons/fa";
import { FaThumbsUp } from "react-icons/fa";
import { MdOutlineInsertComment } from "react-icons/md";
import { MdOutlineCommentsDisabled } from "react-icons/md";
import { FaRegBookmark } from "react-icons/fa";
import { FaBookmark } from "react-icons/fa";

function App() {
  const [heart, setHeart] = React.useState(false);
  const [thumbs, setThumbs] = React.useState(false);
  const [comment, setComment] = React.useState(false);
  const [bookmark, setBookmark] = React.useState(false);

  return (
    <main>
      <div className="box">
        <button onClick={() => setHeart((h) => !h)} className="Heart">
          {heart ? <FcLike /> : <FaRegHeart />}
        </button>
        <button onClick={() => setThumbs((t) => !t)} className="Thumbs">
          {thumbs ? <FaThumbsUp /> : <FaRegThumbsUp />}
        </button>
        <button onClick={() => setComment((c) => !c)} className="Comment">
          {comment ? <MdOutlineCommentsDisabled /> : <MdOutlineInsertComment />}
        </button>
        <button onClick={() => setBookmark((b) => !b)} className="Bookmark">
          {bookmark ? <FaBookmark /> : <FaRegBookmark />}
        </button>
      </div>
    </main>
  );
}

export default App;
