import * as Location from 'expo-location';
import axios from 'axios';

export const locationService = {
  async getAddressFromCoords(coords) {
    try {
      const results = await Location.reverseGeocodeAsync(coords);
      if (results.length > 0) {
        const r = results[0];
        return `${r.street}, ${r.streetNumber} — ${r.district}, ${r.city}/${r.region}`;
      }
      return `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`;
    } catch {
      return 'Localização obtida';
    }
  },

  async getNearbyPoliceStations(coords) {

    const query = `
      [out:json][timeout:10];
      (
        node["amenity"="police"](around:3000,${coords.latitude},${coords.longitude});
        way["amenity"="police"](around:3000,${coords.latitude},${coords.longitude});
      );
      out body;
    `;
    try {
      const res = await axios.post('https://overpass-api.de/api/interpreter', query, {
        headers: { 'Content-Type': 'text/plain' },
      });
      return res.data.elements.slice(0, 3).map((el) => ({
        name: el.tags?.name || 'Delegacia',
        lat: el.lat || el.center?.lat,
        lon: el.lon || el.center?.lon,
      }));
    } catch {
      return [];
    }
  },

  getMapsLink(coords) {
    return `https://maps.google.com/?q=${coords.latitude},${coords.longitude}`;
  },
};
