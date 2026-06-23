export default async function BlogPage() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
    const posts = await res.json()

    return (
        <div>
            {posts.map((post: { id: number; title: string }) => (
                <div key={post.id}
                className="">
                    <p>{post.title}</p>
                </div>
            ))}
        </div>

    )
}

