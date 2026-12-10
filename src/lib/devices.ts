import { STATUSES, SYSTEMS, type DeviceType, type Status, type SystemId } from '../config';
import { devices, type Device, type Report } from '../data/devices';

export function deviceName(d: Device): string {
  return `${d.brand} ${d.model}`;
}

export function devicePath(d: Device): string {
  return `/${d.type}/${d.slug}/`;
}

/** Best status reported for a device on one system, or null when there are no reports. */
export function statusFor(d: Device, system: SystemId): Status | null {
  const found = d.reports.filter((r) => r.system === system).map((r) => r.status);
  if (!found.length) return null;
  return [...found].sort((a, b) => STATUSES.indexOf(a) - STATUSES.indexOf(b))[0];
}

/** Status on every tracked system, in display order. */
export function statusMatrix(d: Device): { system: SystemId; name: string; status: Status | null }[] {
  return SYSTEMS.map((s) => ({ system: s.id, name: s.name, status: statusFor(d, s.id) }));
}

export function reportsFor(d: Device, system: SystemId): Report[] {
  return d.reports.filter((r) => r.system === system);
}

/** The first reported system/status, used for list items. */
export function headline(d: Device): { system: SystemId; name: string; status: Status } | null {
  for (const m of statusMatrix(d)) if (m.status) return m as { system: SystemId; name: string; status: Status };
  return null;
}

export function devicesOfType(type: DeviceType): Device[] {
  return devices.filter((d) => d.type === type).sort((a, b) => deviceName(a).localeCompare(deviceName(b), 'en', { numeric: true }));
}

export { devices };
