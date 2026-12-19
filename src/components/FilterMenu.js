import React from 'react';

const FilterMenu = ({
  selectedType,
  setSelectedType,
  selectedBorough,
  setSelectedBorough,
}) => (
  <div className='map-filter-bar' role='group' aria-label='Filter water stops'>
    <div className='map-filter-intro'>
      <span className='map-filter-label'>Explore</span>
      <span className='map-filter-description'>Filter water stops</span>
    </div>
    <div className='map-filter-fields'>
      <label className='map-filter-field'>
        <span>Water type</span>
        <select
          value={selectedType}
          onChange={(event) => setSelectedType(event.target.value)}
        >
          <option value=''>All types</option>
          <option value='Public Fill Station'>Public fill station</option>
          <option value='Non-Profit Fill Station'>
            Non-profit fill station
          </option>
          <option value='Private Fill Station'>Private fill station</option>
          <option value='Public Hose Bibb'>Public hose bib</option>
          <option value='Private Hose Bibb'>Private hose bib</option>
          <option value='Non-Profit Hose Bibb'>Non-profit hose bib</option>
          <option value='Bottle'>Bottle</option>
          <option value='Park Drinking Fountain'>
            Park drinking fountain
          </option>
        </select>
      </label>
      <label className='map-filter-field'>
        <span>Borough</span>
        <select
          value={selectedBorough}
          onChange={(event) => setSelectedBorough(event.target.value)}
        >
          <option value=''>All boroughs</option>
          <option value='Manhattan'>Manhattan</option>
          <option value='Brooklyn'>Brooklyn</option>
          <option value='Bronx'>Bronx</option>
          <option value='Queens'>Queens</option>
          <option value='Staten Island'>Staten Island</option>
        </select>
      </label>
    </div>
  </div>
);

export default FilterMenu;
