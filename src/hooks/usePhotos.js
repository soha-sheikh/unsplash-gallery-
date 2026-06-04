import { useState, useEffect } from 'react';
import { fetchPhotos } from '../api/photos';

export function usePhotos(query = "nature") {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPhotos(query)
      .then(data => {
        setPhotos(data.results);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [query]);

  return { photos, loading };
}