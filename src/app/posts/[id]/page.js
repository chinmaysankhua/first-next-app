
export async function generateMetadata({ params }) {
  const { id } = await params;

  return {
    title: `Post ${id} - My Blog`,
    description: `Read Post ${id} on My Blog.`,
  };
}

export default async function PostPage({ params }) {
  const { id } = await params;

  return (
    <main className="flex min-h-screen items-center justify-center">
      <h1 className="text-3xl font-bold">
        Post {id} Details
      </h1>
    </main>
  );
}
