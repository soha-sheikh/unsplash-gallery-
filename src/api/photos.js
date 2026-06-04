const ACCESS_KEY ="79LvXJoZBZ9kiZdBBeFTe561uQUQeJcdR7U5TvXM70A";

export async function fetchPhotos(query = "nature") {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=12`;
  
  const response = await fetch(url, {
    headers: { Authorization: `Client-ID ${ACCESS_KEY}` }
  });

  if (!response.ok) throw new Error("Failed to fetch photos");
  
  return await response.json();
}