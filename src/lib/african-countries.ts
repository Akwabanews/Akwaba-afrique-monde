// 54 États africains membres de l'ONU. Les territoires et le Sahara occidental
// nécessitent une taxonomie distincte, sans préjuger de leur statut.
export const AFRICAN_COUNTRIES = [
['DZ','Algérie'],['AO','Angola'],['BJ','Bénin'],['BW','Botswana'],['BF','Burkina Faso'],['BI','Burundi'],['CV','Cabo Verde'],['CM','Cameroun'],['CF','République centrafricaine'],['TD','Tchad'],['KM','Comores'],['CG','Congo'],['CD','République démocratique du Congo'],['CI','Côte d’Ivoire'],['DJ','Djibouti'],['EG','Égypte'],['GQ','Guinée équatoriale'],['ER','Érythrée'],['SZ','Eswatini'],['ET','Éthiopie'],['GA','Gabon'],['GM','Gambie'],['GH','Ghana'],['GN','Guinée'],['GW','Guinée-Bissau'],['KE','Kenya'],['LS','Lesotho'],['LR','Liberia'],['LY','Libye'],['MG','Madagascar'],['MW','Malawi'],['ML','Mali'],['MR','Mauritanie'],['MU','Maurice'],['MA','Maroc'],['MZ','Mozambique'],['NA','Namibie'],['NE','Niger'],['NG','Nigeria'],['RW','Rwanda'],['ST','Sao Tomé-et-Principe'],['SN','Sénégal'],['SC','Seychelles'],['SL','Sierra Leone'],['SO','Somalie'],['ZA','Afrique du Sud'],['SS','Soudan du Sud'],['SD','Soudan'],['TZ','Tanzanie'],['TG','Togo'],['TN','Tunisie'],['UG','Ouganda'],['ZM','Zambie'],['ZW','Zimbabwe']
] as const;
export type AfricanCountryCode = typeof AFRICAN_COUNTRIES[number][0];
export function countryName(code: string): string | undefined {
  return AFRICAN_COUNTRIES.find(([id]) => id === code.toUpperCase())?.[1];
}
