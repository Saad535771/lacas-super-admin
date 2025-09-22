import React, { useState } from "react";
import { useQuill } from "react-quilljs";

const AddNewBlog = () => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");

  const { quill, quillRef } = useQuill({
    theme: "snow",
    modules: {
      toolbar: [
        [{ header: "1" }, { header: "2" }, { font: [] }],
        [{ size: [] }],
        ["bold", "italic", "underline", "strike", "blockquote"],
        [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
        ["link", "image", "video"],
        ["clean"],
      ],
    },
  });

  // Listen for content changes
  React.useEffect(() => {
    if (quill) {
      quill.on("text-change", () => {
        setContent(quill.root.innerHTML);
      });
    }
  }, [quill]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ title, category, content });
    alert("Blog post saved! Check console for data.");
    setTitle("");
    setCategory("");
    setContent("");
    if (quill) quill.setContents([]);
  };

  return (
    <div className="container-fluid my-5">
      <div className="row justify-content-center">
        <div className="col-lg-12">
          <div className="card shadow-sm">
            <div className="card-header btn-theme text-white text-center py-3">
              <h4 className="mb-0">Add New Blog</h4>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="blogTitle" className="form-label fw-bold">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    id="blogTitle"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="blogCategory" className="form-label fw-bold">Category</label>
                  <select
                    className="form-select"
                    id="blogCategory"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    <option value="" disabled>Select a category</option>
                    <option value="web-development">Web Development</option>
                    <option value="ux-design">UX/UI Design</option>
                    <option value="data-science">Data Science</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label htmlFor="blogContent" className="form-label fw-bold">Content</label>
                  <div ref={quillRef} style={{ height: "200px" }} />
                </div>

                <div className="d-flex justify-content-center align-items-center  gap-2">
                  <button type="submit" className="btn roun btn-theme w-25 py-3 btn-sm">Save Blog</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewBlog;
