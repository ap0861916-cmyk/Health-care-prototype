import { DailyUACRecord } from '../types';

// Generate 180 days of realistic daily UAC data
export function generateHistoricalUACData(): DailyUACRecord[] {
  const records: DailyUACRecord[] = [];
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 180);

  let inHHSCare = 7200;
  let inCBPCustody = 1400;

  for (let i = 0; i < 180; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    const dateStr = currentDate.toISOString().split('T')[0];
    const dayOfWeek = currentDate.getDay(); // 0 = Sun, 6 = Sat

    // Base trend + weekly seasonality (higher weekday apprehensions)
    const seasonalFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 0.82 : 1.12;
    
    // Wave pattern simulating seasonal surge cycle (e.g. spring/summer surge)
    const wave = Math.sin((i / 180) * Math.PI * 3) * 180;
    const randomNoise = (Math.random() - 0.48) * 40;

    // Daily Apprehensions (placed in CBP)
    const baseApprehended = 310 + wave + randomNoise;
    const apprehendedCBP = Math.max(120, Math.round(baseApprehended * seasonalFactor));

    // Transfers out of CBP into HHS (lagged by 1-2 days from apprehensions)
    const transferRate = 0.88 + Math.random() * 0.1;
    const transferredOutCBP = Math.max(100, Math.round(apprehendedCBP * transferRate + (Math.random() - 0.5) * 25));

    // CBP active custody balance
    inCBPCustody = Math.max(300, Math.round(inCBPCustody + apprehendedCBP - transferredOutCBP));

    // Daily Discharges from HHS (sponsors, relative placements)
    // Base discharge capacity fluctuates with weekly business days
    const baseDischargeCapacity = 290 + Math.sin(i / 14) * 35;
    const dischargeSeasonal = dayOfWeek === 0 || dayOfWeek === 6 ? 0.35 : 1.25; // Weekend discharge offices reduced
    const dischargedHHS = Math.max(50, Math.round(baseDischargeCapacity * dischargeSeasonal + (Math.random() - 0.5) * 30));

    // HHS Active Care Load update
    const netPressure = transferredOutCBP - dischargedHHS;
    inHHSCare = Math.max(2500, Math.round(inHHSCare + netPressure));

    records.push({
      date: dateStr,
      apprehendedCBP,
      inCBPCustody,
      transferredOutCBP,
      inHHSCare,
      dischargedHHS,
      netPressure,
    });
  }

  return records;
}

export const initialHistoricalData: DailyUACRecord[] = generateHistoricalUACData();
