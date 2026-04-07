const normalizeMedicineData = (searchedName, rawData) => {
  if (!rawData) {
    return {
      medicineName: searchedName,
      uses: 'Information not available',
      dosage: 'Information not available',
      sideEffects: 'Information not available',
      precautions: 'Information not available',
      warnings: 'Information not available',
      safetyWarnings: [
        'Consult a doctor before using this medicine.',
        'Do not exceed the recommended dosage.',
        'Keep medicines away from children.'
      ],
      verifiedSource: 'OpenFDA',
      verificationLabel: 'Verified Information',
      disclaimer:
        'This information is for educational purposes only. Please consult a doctor.',
      cachedAt: new Date()
    };
  }

  const genericName =
    rawData?.openfda?.generic_name?.[0] ||
    rawData?.openfda?.brand_name?.[0] ||
    searchedName;

  return {
    medicineName: genericName.toLowerCase(),
    uses: rawData?.indications_and_usage?.[0] || 'Information not available',
    dosage:
      rawData?.dosage_and_administration?.[0] || 'Information not available',
    sideEffects:
      rawData?.adverse_reactions?.[0] || 'Information not available',
    precautions: rawData?.precautions?.[0] || 'Information not available',
    warnings: rawData?.warnings?.[0] || 'Information not available',
    safetyWarnings: [
      rawData?.boxed_warning?.[0] || 'Consult a doctor before using this medicine.',
      'Do not exceed the recommended dosage.',
      'Use only as directed by a healthcare professional.'
    ],
    verifiedSource: 'OpenFDA',
    verificationLabel: 'Verified Information',
    disclaimer:
      'This information is for educational purposes only. Please consult a doctor.',
    cachedAt: new Date()
  };
};

module.exports = { normalizeMedicineData };