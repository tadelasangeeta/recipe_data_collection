import React, {useState, useEffect} from "react";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("title");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState(null);
  const itemsPerPage = 3;
  
  useEffect(() => {
    fetch("/recipes.json")
    .then((res) => res.json())
    .then((data) => setRecipes(data));
  }, []);

  const filtered = recipes.filter((r) => r.title.toLowerCase().includes(search.toLowerCase()));

  const sorted = [...filtered].sort((a, b) => {
    if(sortField === "rating")
      return b.rating - a.rating;
    if(sortField === "title")
      return a.title.localeCompare(b.title);
    return 0;
  });

  const start = (page-1)* itemsPerPage;
  const paginated = sorted.slice(start, start+itemsPerPage);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
     <div className="max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-center text-orange-600 mb-6">
        Recipe Collection
      </h1>
      {/* Search + Sort */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
        <input 
        type="text"
        placeholder = "search recipes..."
        className="w-full md: w-1/2 border rounded-lg px-4 py-2 shadow focus:ring focus:ring-orange-300"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />
        <select className="border rounded-lg px-4 py-2 shadow bg-white" value={sortField} onChange={(e) => setSortField(e.target.value)}>
          <option value="title">Sort by Title</option>
          <option value="rating">Sort by Rating</option>
        </select>

      </div>
      {/* Recipe Cards */}
      <div className="grid gap-6 sm:grid-cols-2">
       {paginated.map((recipe, i) => (
        <div
        key={i}
        className="bg-white p-5 rounded-2xl shadow-lg hover:shadow-xl transition"
        >
          <h2 className="text-xl font-semibold text-gray-800">{recipe.title}</h2>
          <p className="text-sm text-gray-500">{recipe.cuisine}</p>
          <p className="mt-2 text-gray-700">{recipe.description}</p>
          <p className="mt-2 text-yellow-600 font-medium">{recipe.rating}</p>
          <p className="text-gray-500 text-5m">{recipe.total_time} mins (Prep{recipe.prep_time} + Cook{" "} {recipe.cook_time})</p>
          {/* Toggle button for details */}
          <button onClick={() => setExpanded(expanded === i ? null : i)} className="mt-3 inline-block text-white bg-orange-500 px-4 py-2 rounded-lg shadow hover:bg-orange-600 transition">
            {expanded === i ? "Hide Details": "View Details"}
          </button>
          {/* Expanded section*/}
          {expanded === i && (
            <div className="mt-4 border-t pt-3">
              <h3 className="font-semibold">
                Ingredients:
              </h3>
              <ul className="list-disc ml-6 text-gray-700">
               {recipe.ingredients.map((ing, idx) => (
                <li key={idx}>{ing}</li>
               ))}
              </ul>
              <h3 className="font-semibold mt-3">
              Instructions:
              </h3>
              <ol className="list-decimal ml-6 text-gray-700">
               {recipe.instructions.map((step, idx) => (
                <li key={idx}> 
                  {step}
                </li>
               ))}
              </ol>
              <a 
              href={recipe.URL} 
              target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-blue-600 underline">
                View Full Recipe
              </a>
              </div>
          )}
          </div>
       ))}
      </div>
      {/* pagination */}
      <div className="flex justify-center gap-4 mt-8">
        <button onClick={() => setPage((p) => Math.max(p-1, 1))} className="px-5 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition">
          Prev
        </button>
        <button onClick={() => setPage((p) => (start + itemsPerPage < sorted.length ? p + 1 : p))} className="px-5 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition">
          Next
        </button>

      </div>
     </div>
    </div>
  );
}

export default App;