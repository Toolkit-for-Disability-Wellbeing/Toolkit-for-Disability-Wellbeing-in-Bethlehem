const CATEGORY_LABELS = {
  'legal-aid': 'Legal Aid',
  'community-organizations': 'Community Organizations',
  'mutual-aid-support': 'Mutual Aid Support',
  'collaborative-support': 'Collaborative Support',
  'mental-health-support': 'Mental Health Support',
  'employment-support': 'Employment Support',
  'food-access-and-housing-support': 'Food Access and Housing Support',
  'healthcare-support': 'Healthcare Support',
  'transportation-services': 'Transportation Services',
  'multilingual-support': 'Multilingual Support',
  general: 'General',
}

const CATEGORY_LABELS_ES = {
  'legal-aid': 'Asistencia legal',
  'community-organizations': 'Organizaciones comunitarias',
  'mutual-aid-support': 'Apoyo de ayuda mutua',
  'collaborative-support': 'Apoyo colaborativo',
  'mental-health-support': 'Apoyo de salud mental',
  'employment-support': 'Apoyo al empleo',
  'food-access-and-housing-support': 'Apoyo de vivienda y acceso a alimentos',
  'healthcare-support': 'Apoyo de atención médica',
  'transportation-services': 'Servicios de transporte',
  'multilingual-support': 'Soporte multilingüe',
  general: 'General',
}

export function getCategoryLabel(value, lang = 'en') {
  if (lang === 'es') {
    return CATEGORY_LABELS_ES[value] || CATEGORY_LABELS[value] || value || 'General'
  }
  return CATEGORY_LABELS[value] || value || 'General'
}
