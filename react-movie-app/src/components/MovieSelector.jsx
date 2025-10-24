import {useState} from 'react';

function MovieSelector(){
    const [selectedGenre, setSelectedGenre] = useState("");
    const [isLoading, setIsLoading] = useState(false); 
    const [error, setError] = useState(""); 
    const [movies, setMovies] = useState([]);

    const moviesData = {
    Horror : ["The Ring", "The Shining", "The Exorcist"],
    Comedy : ["Airplane!",  "The Hangover",  "Blazing Saddles"],
    Family : ["Finding Nemo", "The Incredibles", "Toy Story", "Monster House"]
};

    const fetchMovies = () => {
        if(!selectedGenre) {
            setError("Please choose a genre!");
            return;
        }
        setError("");
        setIsLoading(true);
        setTimeout(() => {
            setMovies(moviesData[selectedGenre]);
            setIsLoading(false);
        }, 1000);
        
    };

    return(
        <div>
             <label>
                Select Genre:
                <select
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}>
                    <option value="">--Choose a Genre--</option>
                    <option value="Horror">Horror</option>
                    <option value="Comedy">Comedy</option>
                    <option value="Family">Family</option>
                </select>

                {/* <select value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}>
                    <option value="">-- Choose a genre --</option>
                    {Object.keys(moviesData).map((g) => (
                        <option key={g} value={g}>{g}</option>
                    ))}
                </select> */}
            </label>
            <button onClick={fetchMovies}>Fetch Movies</button>
            {/* while loading movies, show mesage to screen */}
            {isLoading && <p>Loading movies...</p>}

            {error && <p style={{color: 'red'}}>{error}</p>}
            
            {movies.length > 0 && (
                <div>
                   <h2>Movies in {selectedGenre} Genre:</h2>
                    <ul>
                        {movies.map((movie, index) => (
                            <li key={index}>{movie}</li>
                        ))}
                    </ul>
                </div> 
            )}
        </div>
    );
}
export default MovieSelector;