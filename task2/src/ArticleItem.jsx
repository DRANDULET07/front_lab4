import React, { useState } from "react";

function ArticleItem({ article, onClickRemove }) {
  const [isOpened, setIsOpened] = useState(false);

  const handleToggle = (e) => {
    e.preventDefault();
    setIsOpened((prev) => !prev);
  };

  const handleRemove = () => {
    onClickRemove(article.id);
  };

  return (
    <li style={{ marginBottom: "12px" }}>
      <a
        href={`#${article.id}`}
        title="Toggle summary"
        onClick={handleToggle}
        style={{ marginRight: "8px" }}
      >
        {article.title}
      </a>

      <button onClick={handleRemove}>×</button>

      <p style={{ display: isOpened ? "block" : "none", marginTop: "4px" }}>
        {article.summary}
      </p>
    </li>
  );
}

export default ArticleItem;