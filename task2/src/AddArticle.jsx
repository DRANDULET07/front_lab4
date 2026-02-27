import React from "react";

function AddArticle({
  name,
  title,
  summary,
  onChangeTitle,
  onChangeSummary,
  onClickAdd,
}) {
  return (
    <section style={{ marginBottom: "20px" }}>
      <h1>{name}</h1>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={onChangeTitle}
        style={{ display: "block", marginBottom: "8px", padding: "6px" }}
      />
      <input
        type="text"
        placeholder="Summary"
        value={summary}
        onChange={onChangeSummary}
        style={{ display: "block", marginBottom: "8px", padding: "6px" }}
      />
      <button onClick={onClickAdd}>Add</button>
    </section>
  );
}

export default AddArticle;