// Batch 2: printers with Linux support from HP's HPLIP device list and the brlaser driver.

import type { Device, Localized, Report } from './devices';
import { brlaserLinux, hplipLinux } from './templates';

const AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };

const hp = (slug: string, model: string, plugin: 0 | 1 | 2, aio = false): Device => ({
  slug, type: 'printers', brand: 'HP', model, kind: aio ? AIO : undefined, reports: [hplipLinux(plugin, aio)],
});
const br = (model: string, aio = false): Device => ({
  slug: 'brother-' + model.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  type: 'printers', brand: 'Brother', model, kind: aio ? AIO : undefined, reports: [brlaserLinux()],
});

export const batch2: Device[] = [
  // HP LaserJet
  hp('hp-laserjet-1010', 'LaserJet 1010', 0),
  hp('hp-laserjet-1022n', 'LaserJet 1022n', 2),
  hp('hp-laserjet-1200', 'LaserJet 1200', 0),
  hp('hp-laserjet-1320', 'LaserJet 1320', 0),
  hp('hp-laserjet-p1005', 'LaserJet P1005', 1),
  hp('hp-laserjet-professional-p1102', 'LaserJet Professional P1102', 1),
  hp('hp-laserjet-p2015', 'LaserJet P2015', 0),
  hp('hp-laserjet-p2035', 'LaserJet P2035', 1),
  hp('hp-laserjet-p2055dn', 'LaserJet P2055dn', 0),
  hp('hp-laserjet-pro-cp1025nw', 'LaserJet Pro CP1025nw', 1),
  hp('hp-laserjet-m1005-mfp', 'LaserJet M1005 MFP', 1, true),
  hp('hp-laserjet-professional-m1132-mfp', 'LaserJet Professional M1132 MFP', 0, true),
  hp('hp-laserjet-m1319f-mfp', 'LaserJet M1319f MFP', 1, true),
  hp('hp-laserjet-m1536dnf-mfp', 'LaserJet M1536dnf MFP', 0, true),
  hp('hp-laserjet-pro-mfp-m125nw', 'LaserJet Pro MFP M125nw', 0, true),
  hp('hp-laserjet-pro-mfp-m26nw', 'LaserJet Pro MFP M26nw', 0, true),
  // HP inkjet
  hp('hp-deskjet-1510', 'DeskJet 1510', 0, true),
  hp('hp-deskjet-2130', 'DeskJet 2130', 0, true),
  hp('hp-deskjet-2540', 'DeskJet 2540', 0, true),
  hp('hp-deskjet-3050-j610', 'DeskJet 3050 J610', 0, true),
  hp('hp-deskjet-3630', 'DeskJet 3630', 0, true),
  hp('hp-deskjet-f2480', 'DeskJet F2480', 0, true),
  hp('hp-envy-4500', 'ENVY 4500', 0, true),
  hp('hp-officejet-6500-e710', 'Officejet 6500 E710', 0, true),
  // Brother mono lasers (brlaser)
  br('HL-1110'),
  br('HL-2140'),
  br('HL-2270DW'),
  br('HL-L2300D'),
  br('HL-L2340D'),
  br('HL-L2360D'),
  br('DCP-1510', true),
  br('DCP-7055', true),
  br('DCP-7065DN', true),
  br('DCP-L2540DW', true),
  br('MFC-7360N', true),
  br('MFC-7840W', true),
  br('MFC-L2710DW', true),
];

/** Linux reports for HP printers already on the site. */
export const batch2Extra: Record<string, Report[]> = {
  'hp-laserjet-1020-plus': [hplipLinux(1)],
  'hp-laserjet-1020': [hplipLinux(1)],
  'hp-laserjet-1018': [hplipLinux(1)],
  'hp-laserjet-p1006': [hplipLinux(1)],
  'hp-laserjet-pro-m1212nf-mfp': [hplipLinux(0, true)],
  'hp-laserjet-pro-mfp-m127fw': [hplipLinux(1, true)],
  'hp-laserjet-pro-400-color-m451nw': [hplipLinux(0)],
  'hp-psc-1210': [hplipLinux(0, true)],
  'hp-officejet-pro-6975': [hplipLinux(0, true)],
};
