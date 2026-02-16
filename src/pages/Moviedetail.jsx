import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function Moviedetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getmovie() {
      const res = await fetch( `http://www.omdbapi.com/?apikey=b520b7d9&i=${id}`)
      const data = await res.json();
      setMovie(data);
      console.log(data);
    }
    getmovie();
     }, [id]);

  if (!movie) return <div>Loading...</div>;

  return (
    <div className="movie-detail">
		<h2>f{movie.Title}</h2>
		<img alt={movie.Title} src={movie.Poster} />
		<p><strong>Genre:</strong> {movie.Genre}</p>
		<p><strong>Released:</strong> {movie.Released}</p>
		<p><strong>Plot:</strong> {movie.Plot}</p>
	</div>
  )
}

export default Moviedetail;
