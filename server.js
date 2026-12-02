const express = require("express");
const app = express();
app.use(express.json());

let posts = [], comments = [], postId = 1, commentId = 1;
const find = (id) => posts.find((p) => p.id === Number(id));

app.post("/posts", (req, res) => {
    const { title, content } = req.body || {};
    if (!title || !content) return res.status(400).json({ error: "title and content required" });
    const post = { id: postId++, title, content, likes: 0 };
    posts.push(post);
    res.status(201).json(post);
});

app.get("/posts", (req, res) => res.json(posts));

app.get("/posts/:id", (req, res) => {
    const post = find(req.params.id);
    post ? res.json(post) : res.status(404).json({ error: "Not found" });
});

app.put("/posts/:id", (req, res) => {
    const post = find(req.params.id);
    if (!post) return res.status(404).json({ error: "Not found" });
    const { title, content } = req.body || {};
    if (!title && !content) return res.status(400).json({ error: "title or content required" });
    if (title) post.title = title;
    if (content) post.content = content;
    res.json(post);
});

app.delete("/posts/:id", (req, res) => {
    const post = find(req.params.id);
    if (!post) return res.status(404).json({ error: "Not found" });
    posts = posts.filter((p) => p !== post);
    comments = comments.filter((c) => c.postId !== post.id);
    res.sendStatus(204);
});

app.post("/posts/:id/like", (req, res) => {
    const post = find(req.params.id);
    if (!post) return res.status(404).json({ error: "Not found" });
    post.likes++;
    res.json(post);
});

app.post("/posts/:id/comments", (req, res) => {
    const post = find(req.params.id);
    if (!post) return res.status(404).json({ error: "Not found" });
    const { content } = req.body || {};
    if (!content) return res.status(400).json({ error: "content required" });
    const comment = { id: commentId++, postId: post.id, content };
    comments.push(comment);
    res.status(201).json(comment);
});

app.get("/posts/:id/comments", (req, res) => {
    const post = find(req.params.id);
    if (!post) return res.status(404).json({ error: "Not found" });
    res.json(comments.filter((c) => c.postId === post.id));
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));