import { useEffect, useState } from 'react';
import { CircleMarker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

const LocationMarker = () => {
  const [position, setPosition] = useState(null);

  useMapEvents({
    locationfound: (event) => {
      setPosition(event.latlng);
    },
  });

  return position ? (
    <CircleMarker
      center={position}
      radius={7}
      pathOptions={{
        color: '#ffffff',
        weight: 2,
        fillColor: '#168de2',
        fillOpacity: 1,
      }}
    />
  ) : null;
};

export const LocateMeControl = () => {
  const map = useMap();

  useEffect(() => {
    const LocateControl = L.Control.extend({
      options: { position: 'topleft' },

      onAdd() {
        const container = L.DomUtil.create(
          'div',
          'leaflet-bar leaflet-control leaflet-control-locate'
        );
        const button = L.DomUtil.create(
          'button',
          'leaflet-control-locate-button',
          container
        );

        button.type = 'button';
        button.title = 'Locate me';
        button.setAttribute('aria-label', 'Locate me');
        button.innerHTML =
          '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="6.25"/><circle class="locate-target-center" cx="12" cy="12" r="1.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/></svg>';

        L.DomEvent.disableClickPropagation(container);
        L.DomEvent.on(button, 'click', () => {
          map.locate({ setView: true, maxZoom: 16 });
        });

        return container;
      },
    });

    const control = new LocateControl();
    map.addControl(control);

    return () => {
      map.removeControl(control);
    };
  }, [map]);

  return null;
};

export default LocationMarker;
