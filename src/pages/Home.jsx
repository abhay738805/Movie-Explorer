import { useState, useEffect, useRef } from "react";
import Movielist from "../components/Movielist";

function Home() {
  const [movies,setMovies] = useState([])
  const [loading,setLoading] = useState(false)
  const inputref = useRef()

  const fetchMovies = async (query) => {
      setLoading(true)
      const res = await fetch(`http://www.omdbapi.com/?apikey=b520b7d9&s=${query}`)
      const data = await res.json()
      console.log(data)
      setMovies(data.Search || [])
      setLoading(false) 
  }
  useEffect(() => {
  fetchMovies("avengers")
},[])

  const handelSearch = (e) => {
    e.preventDefault()
    const query = inputref.current.value.trim();
    if (query)  fetchMovies(query)
  }
  return (
      <div className="home">
        <form onSubmit={handelSearch}>
          <input ref={inputref} className="searchInput" placeholder="Search for a movie..." />
          <button type="submit">Search 🔎</button>
        </form>

          {loading ? <p>Loading...</p> : <Movielist movies={movies} />}
        <Movielist movies={movies} />
      </div>
  );
}

export default Home;
