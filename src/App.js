import { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, GeoJSON, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import MarkerClusterGroup from 'react-leaflet-cluster';

import './App.css';
import Instructions from './components/Instructions';
import GeoCodeBar, { SearchResultMarker } from './components/GeoCodeBar';
import LocationMarker, { LocateMeControl } from './components/LocationMarker';
import FilterMenu from './components/FilterMenu';
import WaterForm from './components/WaterForm';
import axios from 'axios';

const configuredApiUrl = (process.env.REACT_APP_API_URL || '')
  .trim()
  .replace(/\/+$/, '');
const API_BASE_URL =
  window.location.hostname === 'localhost'
    ? 'http://localhost:5000'
    : configuredApiUrl && configuredApiUrl !== 'https://vercel.app'
      ? configuredApiUrl
      : 'https://water-witch-back-tau.vercel.app';

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const blueIcon = new L.Icon({
  iconUrl:
    'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const greenIcon = new L.Icon({
  iconUrl:
    'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const redIcon = new L.Icon({
  iconUrl:
    'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const violetIcon = new L.Icon({
  iconUrl:
    'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-violet.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const views = [
  { value: 'map', label: 'Map' },
  { value: 'form', label: 'Add a location' },
  { value: 'instructions', label: 'Helpful tips' },
];

const addFountainAPI = (marker) => {
  return axios
    .post(`${API_BASE_URL}/fountains`, marker)
    .then((response) => response.data);
};

const App = () => {
  const [selectedType, setSelectedType] = useState('');
  const [selectedBorough, setSelectedBorough] = useState('');
  const [fountains, setFountains] = useState([]);
  const [icon, setIcon] = useState(blueIcon);
  const [selectedOption, setSelectedOption] = useState('map');
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [isSearchPanelOpen, setIsSearchPanelOpen] = useState(false);
  const [searchResult, setSearchResult] = useState(null);

  const handleFormSubmit = async (form) => {
    const newMarker = await addFountainAPI(form);
    setFountains((prevMarkers) => [...prevMarkers, newMarker]);
    return newMarker;
  };

  const requestUrl = useMemo(() => {
    let url = `${API_BASE_URL}/fountains`;
    if (selectedType) {
      url += `?type=${selectedType}`;
    }
    if (selectedBorough) {
      url += `${selectedType ? '&' : '?'}borough=${selectedBorough}`;
    }
    return url;
  }, [selectedType, selectedBorough]);

  useEffect(() => {
    if (selectedType === '') {
      setIcon(blueIcon);
    } else if (
      selectedType === 'Private Fill Station' ||
      selectedType === 'Private Hose Bibb'
    ) {
      setIcon(redIcon);
    } else if (
      selectedType === 'Public Fill Station' ||
      selectedType === 'Public Hose Bibb' ||
      selectedType === 'Park Drinking Fountain'
    ) {
      setIcon(blueIcon);
    } else if (
      selectedType === 'Non-Profit Fill Station' ||
      selectedType === 'Non-Profit Hose Bibb'
    ) {
      setIcon(violetIcon);
    } else if (selectedType === 'Bottle') {
      setIcon(greenIcon);
    }
  }, [selectedType]);

  //Refresh fountains on url change
  useEffect(() => {
    const getFountains = async () => {
      const response = await axios.get(requestUrl);
      setFountains(response.data);
    };

    getFountains();
  }, [requestUrl]);

  const apiKey = process.env.REACT_APP_LOC;
  
  return (
    <div className='app-shell'>
      <header className='app-header'>
        <div className='app-brand'>
          <div className='app-brand-mark' aria-hidden='true'>
            <svg viewBox='0 0 48 48' focusable='false'>
              <path d='M24 5C18 14 11 21 11 29a13 13 0 0 0 26 0c0-8-7-15-13-24Z' />
              <path d='M18 30a6 6 0 0 0 6 6' />
            </svg>
          </div>
          <div>
            <p className='app-eyebrow'>NYC COMMUNITY WATER MAP</p>
            <h1>WaterWitch</h1>
          </div>
        </div>
        <p className='app-header-note'>Find water. Share water.</p>
      </header>

      <nav className='app-navigation' aria-label='WaterWitch views'>
        {views.map(({ value, label }) => (
          <button
            type='button'
            key={value}
            className={selectedOption === value ? 'is-active' : ''}
            aria-pressed={selectedOption === value}
            onClick={() => setSelectedOption(value)}
          >
            {label}
          </button>
        ))}
      </nav>

      <main className='app-content'>
        {selectedOption === 'instructions' && (
          <Instructions className='fullscreen-component' />
        )}
        {selectedOption === 'form' && (
          <WaterForm
            className='fullscreen-component form'
            handleFormSubmit={handleFormSubmit}
          />
        )}
        {selectedOption === 'map' && (
          <section className='map-view' aria-labelledby='map-heading'>
            <div className='map-caption'>
              <div>
                <p className='app-eyebrow'>A little refreshment, nearby</p>
                <h2 id='map-heading'>Find a water stop</h2>
              </div>
            </div>
            <div className='map-tools' role='group' aria-label='Map tools'>
              <button
                type='button'
                className={`map-tool-toggle${isFilterPanelOpen ? ' is-open' : ''}`}
                aria-controls='map-filter-panel'
                aria-expanded={isFilterPanelOpen}
                onClick={() => setIsFilterPanelOpen((open) => !open)}
              >
                <svg viewBox='0 0 24 24' aria-hidden='true' focusable='false'>
                  <path d='M4 7h7m4 0h5M4 17h3m4 0h9' />
                  <circle cx='13' cy='7' r='2' />
                  <circle cx='9' cy='17' r='2' />
                </svg>
                <span>Filters</span>
                <svg
                  className='map-tool-chevron'
                  viewBox='0 0 24 24'
                  aria-hidden='true'
                  focusable='false'
                >
                  <path d='m7 10 5 5 5-5' />
                </svg>
              </button>
              <button
                type='button'
                className={`map-tool-toggle${isSearchPanelOpen ? ' is-open' : ''}`}
                aria-controls='map-search-panel'
                aria-expanded={isSearchPanelOpen}
                onClick={() => setIsSearchPanelOpen((open) => !open)}
              >
                <svg viewBox='0 0 24 24' aria-hidden='true' focusable='false'>
                  <circle cx='10.8' cy='10.8' r='6.3' />
                  <path d='m15.4 15.4 4.1 4.1' />
                </svg>
                <span>Search</span>
                <svg
                  className='map-tool-chevron'
                  viewBox='0 0 24 24'
                  aria-hidden='true'
                  focusable='false'
                >
                  <path d='m7 10 5 5 5-5' />
                </svg>
              </button>
            </div>
            <div
              id='map-filter-panel'
              className='map-tool-panel'
              hidden={!isFilterPanelOpen}
            >
              <FilterMenu
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                selectedBorough={selectedBorough}
                setSelectedBorough={setSelectedBorough}
              />
            </div>
            <div
              id='map-search-panel'
              className='map-tool-panel'
              hidden={!isSearchPanelOpen}
            >
              <GeoCodeBar apiKey={apiKey} onSelectResult={setSearchResult} />
            </div>
            <div className='map'>
              <MapContainer
                center={[40.7157, -73.8667]}
                zoom={11}
                scrollWheelZoom
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                />
                <LocationMarker />
                <LocateMeControl />
                <SearchResultMarker result={searchResult} />
                <GeoJSON data={fountains} />
                <MarkerClusterGroup
                  chunkedLoading
                  id='marker-cluster'
                  animateAddingMarkers={false}
                  maxClusterRadius={88}
                >
                  {fountains.map((fountain) => (
                    <Marker
                      key={fountain.id}
                      position={[fountain.latitude, fountain.longitude]}
                      icon={icon}
                    >
                      <Popup>
                        Name: {fountain.name} <br /> Details: {fountain.details}
                        <br />
                        Type: {fountain.type} <br /> Lat/Lon: <br />
                        {fountain.latitude} <br />
                        {fountain.longitude}
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              </MapContainer>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default App;
