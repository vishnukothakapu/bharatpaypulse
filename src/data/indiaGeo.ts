export interface StateGeoInfo {
  name: string;
  lat: number;
  lng: number;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'North East' | 'Islands';
  capital: string;
}

export const INDIA_STATES_GEO: Record<string, StateGeoInfo> = {
  'Maharashtra': { name: 'Maharashtra', lat: 19.7515, lng: 75.7139, region: 'West', capital: 'Mumbai' },
  'Karnataka': { name: 'Karnataka', lat: 15.3173, lng: 75.7139, region: 'South', capital: 'Bengaluru' },
  'Tamil Nadu': { name: 'Tamil Nadu', lat: 11.1271, lng: 78.6569, region: 'South', capital: 'Chennai' },
  'Uttar Pradesh': { name: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462, region: 'North', capital: 'Lucknow' },
  'Gujarat': { name: 'Gujarat', lat: 22.2587, lng: 71.1924, region: 'West', capital: 'Gandhinagar' },
  'Rajasthan': { name: 'Rajasthan', lat: 27.0238, lng: 74.2179, region: 'North', capital: 'Jaipur' },
  'West Bengal': { name: 'West Bengal', lat: 22.9868, lng: 87.8550, region: 'East', capital: 'Kolkata' },
  'Madhya Pradesh': { name: 'Madhya Pradesh', lat: 22.9734, lng: 78.6569, region: 'Central', capital: 'Bhopal' },
  'Telangana': { name: 'Telangana', lat: 18.1124, lng: 79.0193, region: 'South', capital: 'Hyderabad' },
  'Andhra Pradesh': { name: 'Andhra Pradesh', lat: 15.9129, lng: 79.7400, region: 'South', capital: 'Amaravati' },
  'Bihar': { name: 'Bihar', lat: 25.0961, lng: 85.3131, region: 'East', capital: 'Patna' },
  'Punjab': { name: 'Punjab', lat: 31.1471, lng: 75.3412, region: 'North', capital: 'Chandigarh' },
  'Haryana': { name: 'Haryana', lat: 29.0588, lng: 76.0856, region: 'North', capital: 'Chandigarh' },
  'Kerala': { name: 'Kerala', lat: 10.8505, lng: 76.2711, region: 'South', capital: 'Thiruvananthapuram' },
  'Delhi': { name: 'Delhi', lat: 28.7041, lng: 77.1025, region: 'North', capital: 'New Delhi' },
  'Odisha': { name: 'Odisha', lat: 20.9517, lng: 85.0985, region: 'East', capital: 'Bhubaneswar' },
  'Jharkhand': { name: 'Jharkhand', lat: 23.6102, lng: 85.2799, region: 'East', capital: 'Ranchi' },
  'Assam': { name: 'Assam', lat: 26.2006, lng: 92.9376, region: 'North East', capital: 'Dispur' },
  'Chhattisgarh': { name: 'Chhattisgarh', lat: 21.2787, lng: 81.8661, region: 'Central', capital: 'Raipur' },
  'Uttarakhand': { name: 'Uttarakhand', lat: 30.0668, lng: 79.0193, region: 'North', capital: 'Dehradun' },
  'Himachal Pradesh': { name: 'Himachal Pradesh', lat: 31.1048, lng: 77.1734, region: 'North', capital: 'Shimla' },
  'Jammu & Kashmir': { name: 'Jammu & Kashmir', lat: 33.7782, lng: 76.5762, region: 'North', capital: 'Srinagar' },
  'Goa': { name: 'Goa', lat: 15.2993, lng: 74.1240, region: 'West', capital: 'Panaji' },
  'Tripura': { name: 'Tripura', lat: 23.9408, lng: 91.9882, region: 'North East', capital: 'Agartala' },
  'Manipur': { name: 'Manipur', lat: 24.6637, lng: 93.9063, region: 'North East', capital: 'Imphal' },
  'Meghalaya': { name: 'Meghalaya', lat: 25.4670, lng: 91.3662, region: 'North East', capital: 'Shillong' },
  'Nagaland': { name: 'Nagaland', lat: 26.1584, lng: 94.5624, region: 'North East', capital: 'Kohima' },
  'Arunachal Pradesh': { name: 'Arunachal Pradesh', lat: 28.2180, lng: 94.7278, region: 'North East', capital: 'Itanagar' },
  'Mizoram': { name: 'Mizoram', lat: 23.1645, lng: 92.9376, region: 'North East', capital: 'Aizawl' },
  'Sikkim': { name: 'Sikkim', lat: 27.5330, lng: 88.5122, region: 'North East', capital: 'Gangtok' },
  'Puducherry': { name: 'Puducherry', lat: 11.9416, lng: 79.8083, region: 'South', capital: 'Pondicherry' },
  'Chandigarh': { name: 'Chandigarh', lat: 30.7333, lng: 76.7794, region: 'North', capital: 'Chandigarh' },
  'Andaman & Nicobar Islands': { name: 'Andaman & Nicobar Islands', lat: 11.7401, lng: 92.6586, region: 'Islands', capital: 'Port Blair' },
  'Dadra & Nagar Haveli and Daman & Diu': { name: 'Dadra & Nagar Haveli and Daman & Diu', lat: 20.4283, lng: 72.8397, region: 'West', capital: 'Daman' },
  'Dadra & Nagar Haveli & Daman & Diu': { name: 'Dadra & Nagar Haveli & Daman & Diu', lat: 20.4283, lng: 72.8397, region: 'West', capital: 'Daman' },
  'Ladakh': { name: 'Ladakh', lat: 34.1526, lng: 77.5771, region: 'North', capital: 'Leh' },
  'Lakshadweep': { name: 'Lakshadweep', lat: 10.5667, lng: 72.6417, region: 'Islands', capital: 'Kavaratti' },
};
