const axios = require('axios');

const fetchMedicineFromAPI = async (name) => {
  const medicineName = (name || '').trim().toLowerCase();

  if (!medicineName) {
    throw {
      type: 'VALIDATION_ERROR',
      message: 'Medicine name is required'
    };
  }

  const baseUrl =
    process.env.MEDICINE_API_BASE_URL || 'https://api.fda.gov/drug/label.json';

  try {
    // First try: exact generic name OR brand name
    const exactQuery = `openfda.generic_name:"${medicineName}" OR openfda.brand_name:"${medicineName}"`;
    const exactUrl = `${baseUrl}?search=${encodeURIComponent(exactQuery)}&limit=1`;

    let response;

    try {
      response = await axios.get(exactUrl, {
        timeout: 10000
      });
    } catch (error) {
      // If no records found, OpenFDA often returns 404
      if (error.response && error.response.status === 404) {
        // Second try: broader text search
        const broadQuery = `"${medicineName}"`;
        const broadUrl = `${baseUrl}?search=${encodeURIComponent(broadQuery)}&limit=1`;

        response = await axios.get(broadUrl, {
          timeout: 10000
        });
      } else {
        throw error;
      }
    }

    const results = response?.data?.results;

    if (!results || results.length === 0) {
      throw {
        type: 'NO_RESULTS',
        message: 'No verified FDA data found for this medicine. Try a generic name.'
      };
    }

    return results[0];
  } catch (error) {
    if (error.type) {
      throw error;
    }

    if (error.response && error.response.status === 404) {
      throw {
        type: 'NO_RESULTS',
        message: 'No verified FDA data found for this medicine. Try a generic name.'
      };
    }

    if (
      error.code === 'ENOTFOUND' ||
      error.code === 'ECONNABORTED' ||
      error.code === 'ECONNREFUSED'
    ) {
      throw {
        type: 'NETWORK_ERROR',
        message: 'Unable to connect to medicine database.'
      };
    }

    throw {
      type: 'SERVER_ERROR',
      message: 'Something went wrong while fetching medicine data.'
    };
  }
};

module.exports = { fetchMedicineFromAPI };