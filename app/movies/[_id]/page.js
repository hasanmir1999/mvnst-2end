import MoviePageContent from "@/components/moviePageContent/MoviePageContent";

export const metadata = {
  title: "movie title",
};

export default async function Movie({ params }) {
  const { _id } = await params;
  const res = await fetch(`https://movienest.liara.run/api/movie/${_id}`);
  const data = await res.json()

  return <MoviePageContent {...data} />;
}
