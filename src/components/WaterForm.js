import React, { useState } from 'react';
import PropTypes from 'prop-types';
import '../App.css';

const initialFormData = {
  latitude: '',
  longitude: '',
  address: '',
  name: '',
  details: '',
  borough: '',
  type: '',
  phone: '',
  email: '',
};

const locationTypes = [
  'Public Fill Station',
  'Public Hose Bibb',
  'Park Drinking Fountain',
  'Non-Profit Fill Station',
  'Non-Profit Hose Bibb',
  'Private Fill Station',
  'Private Hose Bibb',
  'Bottle',
];

const boroughs = ['Manhattan', 'Brooklyn', 'Bronx', 'Queens', 'Staten Island'];

const WaterForm = ({ handleFormSubmit }) => {
  const [formData, setFormData] = useState(initialFormData);
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [locationMessage, setLocationMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleUseMyLocation = () => {
    setLocationMessage('');
    if (!navigator.geolocation) {
      setLocationMessage('Location sharing is not available in this browser.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setFormData((currentData) => ({
          ...currentData,
          latitude: coords.latitude.toFixed(6),
          longitude: coords.longitude.toFixed(6),
        }));
        setIsLocating(false);
        setLocationMessage('Your coordinates are ready to review.');
      },
      () => {
        setIsLocating(false);
        setLocationMessage(
          'We could not get your location. You can enter the coordinates instead.'
        );
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      await handleFormSubmit({
        ...formData,
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
      });
      setFormData({ ...initialFormData });
      setLocationMessage('');
      setSuccessMessage('Thank you — your water stop has been added to the map.');
    } catch {
      setErrorMessage(
        'We could not save this location just now. Please try again in a moment.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className='water-form-page'>
      <div className='water-form-card'>
        <header className='water-form-header'>
          <div className='water-form-emblem' aria-hidden='true'>
            <svg viewBox='0 0 48 48' focusable='false'>
              <path d='M24 5C18 14 11 21 11 29a13 13 0 0 0 26 0c0-8-7-15-13-24Z' />
              <path d='M18 30a6 6 0 0 0 6 6' />
            </svg>
          </div>
          <div>
            <p className='water-form-eyebrow'>A little help goes a long way</p>
            <h2>Add a water stop</h2>
            <p className='water-form-intro'>
              Share a refill spot and help someone find a drink nearby.
            </p>
          </div>
          <span className='water-form-time'>About 2 min</span>
        </header>

        <form className='water-form' onSubmit={handleSubmit}>
          <section className='water-form-section' aria-labelledby='location-heading'>
            <div className='water-form-section-heading'>
              <span className='water-form-step'>01</span>
              <div>
                <h3 id='location-heading'>Where is it?</h3>
                <p>Give this spot a name and a pin.</p>
              </div>
            </div>

            <div className='water-form-fields'>
              <div className='water-field water-field-wide'>
                <label htmlFor='name'>Location name <span>Required</span></label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  autoComplete='organization'
                  placeholder='e.g. Washington Square Park fountain'
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className='water-field water-field-wide'>
                <label htmlFor='address'>Street address <span>Optional</span></label>
                <input
                  type='text'
                  id='address'
                  name='address'
                  autoComplete='street-address'
                  placeholder='Street, cross streets, or a nearby landmark'
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className='water-coordinate-heading'>
              <div>
                <h4>Map coordinates <span>Required</span></h4>
                <p>Drop a precise pin, or use your current location.</p>
              </div>
              <button
                className='water-location-button'
                type='button'
                onClick={handleUseMyLocation}
                disabled={isLocating || isSubmitting}
              >
                <svg viewBox='0 0 20 20' aria-hidden='true'>
                  <path d='M10 2v2m0 12v2M2 10h2m12 0h2' />
                  <circle cx='10' cy='10' r='5.5' />
                  <circle cx='10' cy='10' r='1.5' />
                </svg>
                {isLocating ? 'Finding you…' : 'Use my location'}
              </button>
            </div>

            <div className='water-form-fields water-coordinate-fields'>
              <div className='water-field'>
                <label htmlFor='latitude'>Latitude</label>
                <input
                  type='number'
                  inputMode='decimal'
                  step='any'
                  min='-90'
                  max='90'
                  id='latitude'
                  name='latitude'
                  placeholder='40.7128'
                  value={formData.latitude}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className='water-field'>
                <label htmlFor='longitude'>Longitude</label>
                <input
                  type='number'
                  inputMode='decimal'
                  step='any'
                  min='-180'
                  max='180'
                  id='longitude'
                  name='longitude'
                  placeholder='-74.0060'
                  value={formData.longitude}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            {locationMessage && (
              <p className='water-form-hint' role='status'>{locationMessage}</p>
            )}
          </section>

          <section className='water-form-section' aria-labelledby='kind-heading'>
            <div className='water-form-section-heading'>
              <span className='water-form-step'>02</span>
              <div>
                <h3 id='kind-heading'>What kind of water stop?</h3>
                <p>Choose the closest match.</p>
              </div>
            </div>

            <fieldset className='water-type-fieldset'>
              <legend className='water-visually-hidden'>Water stop type</legend>
              <div className='water-type-options'>
                {locationTypes.map((type) => {
                  const typeId = type.toLowerCase().replace(/\s+/g, '-');
                  return (
                    <label
                      className={`water-type-option${formData.type === type ? ' is-selected' : ''}`}
                      htmlFor={`water-type-${typeId}`}
                      key={type}
                    >
                      <input
                        type='radio'
                        id={`water-type-${typeId}`}
                        name='type'
                        value={type}
                        checked={formData.type === type}
                        onChange={handleChange}
                        required
                      />
                      <span className='water-type-indicator' aria-hidden='true' />
                      <span>{type}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className='water-form-fields water-detail-fields'>
              <div className='water-field'>
                <label htmlFor='borough'>Borough <span>Required</span></label>
                <select
                  id='borough'
                  name='borough'
                  value={formData.borough}
                  onChange={handleChange}
                  required
                >
                  <option value='' disabled>Select a borough</option>
                  {boroughs.map((borough) => (
                    <option value={borough} key={borough}>{borough}</option>
                  ))}
                </select>
              </div>

              <div className='water-field water-field-wide'>
                <label htmlFor='details'>Helpful details <span>Required</span></label>
                <textarea
                  id='details'
                  name='details'
                  rows='3'
                  placeholder='Where in the park? Is it easy to access?'
                  value={formData.details}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </section>

          <details className='water-contact-details'>
            <summary>
              <span>
                <strong>Add a point of contact</strong>
                <small>Optional — share a phone number or email</small>
              </span>
              <span className='water-contact-toggle' aria-hidden='true'>+</span>
            </summary>
            <div className='water-form-fields water-contact-fields'>
              <div className='water-field'>
                <label htmlFor='phone'>Phone <span>Optional</span></label>
                <input
                  type='tel'
                  id='phone'
                  name='phone'
                  autoComplete='tel'
                  placeholder='(212) 555-0123'
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className='water-field'>
                <label htmlFor='email'>Email <span>Optional</span></label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  autoComplete='email'
                  placeholder='name@example.com'
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
          </details>

          {errorMessage && (
            <p className='water-form-message is-error' role='alert'>{errorMessage}</p>
          )}
          {successMessage && (
            <p className='water-form-message is-success' role='status'>{successMessage}</p>
          )}

          <div className='water-form-footer'>
            <p>Thanks for helping keep NYC hydrated.</p>
            <button className='water-submit-button' type='submit' disabled={isSubmitting}>
              {isSubmitting ? 'Adding your spot…' : 'Add to the map'}
              {!isSubmitting && <span aria-hidden='true'>→</span>}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

WaterForm.propTypes = {
  handleFormSubmit: PropTypes.func.isRequired,
};

export default WaterForm;
