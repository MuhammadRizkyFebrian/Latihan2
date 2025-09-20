interface BlogProp {
  params: { id: string; title: string };
}

import BlogCard from "./components/BlogCard";

export default function BlogDetail({ params }: BlogProp) {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <BlogCard
        title={params.title}
        description={`Ini adalah blog dengan ID: ${params.id}`}
      />
    </div>
  );
}
