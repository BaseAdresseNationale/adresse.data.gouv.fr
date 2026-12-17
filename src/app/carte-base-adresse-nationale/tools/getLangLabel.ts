import languesRegionales from '@/app/admin/components/DistrictActions/langues-regionales.json'

const LANG_LABELS: Record<string, string> = Object.fromEntries(
  (languesRegionales as { code: string, label: string }[]).map(({ code, label }) => [code, label]),
)

// Code ISO 639-3 (ex: 'bre') -> libellé lisible (ex: 'breton'), le code à défaut
const getLangLabel = (code: string): string => LANG_LABELS[code] ?? code

export default getLangLabel
