import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Marker, Popup, useMap } from 'react-leaflet';

const GeoCodeBar = ({ apiKey, onSelectResult }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const selectResult = (result) => {
    setQuery(result.label);
    setResults([]);
    setError('');
    onSelectResult(result);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSearching(true);

    try {
      const response = await axios.get(
        `https://api.locationiq.com/v1/autocomplete?key=${apiKey}&q=${encodeURIComponent(
          query.trim()
        )}&limit=5&countrycodes=us&dedupe=1`
      );
      const searchResults = response.data.map(({ lat, lon, display_name }) => ({
        label: display_name,
        x: Number(lat),
        y: Number(lon),
      }));

      setResults(searchResults);
      if (searchResults.length === 1) {
        selectResult(searchResults[0]);
      } else if (searchResults.length === 0) {
        setError('No matching places found. Try a nearby address or landmark.');
      }
    } catch {
      setError('Search could not be completed. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className='map-search-panel'>
      <form className='map-search-form' onSubmit={handleSubmit}>
        <label htmlFor='map-address-search'>Search an address or place</label>
        <div className='map-search-input-row'>
          <input
            id='map-address-search'
            type='search'
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder='Street, park, or landmark'
            required
          />
          <button type='submit' disabled={isSearching}>
            {isSearching ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>
      {error && (
        <p className='map-search-message' role='status'>
          {error}
        </p>
      )}
      {results.length > 0 && (
        <ul className='map-search-results' aria-label='Search results'>
          {results.map((result) => (
            <li key={`${result.x}-${result.y}`}>
              <button type='button' onClick={() => selectResult(result)}>
                <span>{result.label}</span>
                <small>
                  {result.x}, {result.y}
                </small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export const SearchResultMarker = ({ result }) => {
  const map = useMap();

  useEffect(() => {
    if (result) {
      map.flyTo([result.x, result.y], 16, { duration: 0.65 });
    }
  }, [map, result]);

  return result ? (
    <Marker position={[result.x, result.y]}>
      <Popup>
        {result.label}
        <br />
        {result.x}, {result.y}
      </Popup>
    </Marker>
  ) : null;
};

export default GeoCodeBar;
