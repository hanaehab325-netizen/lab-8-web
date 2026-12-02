const url = "http://localhost:3000/posts";

async function request(method, path = "", body) {
    const res = await fetch(url + path, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined
    });
    const text = await res.text();
    console.log(method, url + path, res.status, text);
    return text.startsWith("{") ? JSON.parse(text) : text;
}

async function test() {
    const post = await request("POST", "", { title: "First", content: "Hello" });
    if (!post.id) throw new Error("create failed");
    const p = "/" + post.id;

    await request("GET");
    await request("GET", p);
    await request("PUT", p, { title: "Updated", content: "Updated" });
    await request("POST", p + "/like");
    await request("POST", p + "/comments", { content: "Nice!" });
    await request("GET", p + "/comments");
    await request("POST", "", {});   // 400
    await request("DELETE", p);      // 204
    await request("GET");            // []
    await request("GET", p);         // 404
}

test().catch(console.error);