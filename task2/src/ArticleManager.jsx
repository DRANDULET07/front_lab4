import React, { useState } from "react";
import AddArticle from "./AddArticle";
import ArticleList from "./ArticleList";

function ArticleManager() {
  const [articles, setArticles] = useState([
    {
      id: 1,
      title: "First article",
      summary: "This is the first article summary",
    },
    {
      id: 2,
      title: "Second article",
      summary: "Another interesting article",
    },
  ]);

  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");

  const handleChangeTitle = (e) => {
    setTitle(e.target.value);
  };

  const handleChangeSummary = (e) => {
    setSummary(e.target.value);
  };

  const handleAddArticle = () => {
    const trimmedTitle = title.trim();
    const trimmedSummary = summary.trim();

    if (!trimmedTitle || !trimmedSummary) {
      return;
    }

    const newArticle = {
      id: Date.now(),
      title: trimmedTitle,
      summary: trimmedSummary,
    };

    setArticles((prev) => [...prev, newArticle]);
    setTitle("");
    setSummary("");
  };

  const handleRemoveArticle = (id) => {
    setArticles((prev) => prev.filter((article) => article.id !== id));
  };

  return (
    <div style={{ padding: "24px" }}>
      <AddArticle
        name="Articles"
        title={title}
        summary={summary}
        onChangeTitle={handleChangeTitle}
        onChangeSummary={handleChangeSummary}
        onClickAdd={handleAddArticle}
      />

      <ArticleList
        articles={articles}
        onClickRemove={handleRemoveArticle}
      />
    </div>
  );
}

export default ArticleManager;