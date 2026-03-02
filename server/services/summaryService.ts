import { VitalType } from "@prisma/client";
import { conditionRepository } from "../repositories/conditionRepository";
import { medicationRepository } from "../repositories/medicationRepository";
import { allergyRepository } from "../repositories/allergyRepository";
import { vitalRepository } from "../repositories/vitalRepository";
import { recordRepository } from "../repositories/recordRepository";

export const latestVitalsFromList = (
  vitals: { type: VitalType; valueText: string; measuredAt: Date }[]
) =>
  vitals.reduce<Record<VitalType, { valueText: string; measuredAt: Date }>>((acc, vital) => {
    const current = acc[vital.type];
    if (!current || current.measuredAt < vital.measuredAt) {
      acc[vital.type] = { valueText: vital.valueText, measuredAt: vital.measuredAt };
    }
    return acc;
  }, {} as Record<VitalType, { valueText: string; measuredAt: Date }>);

export const summaryService = {
  addCondition: (data: { userId: string; name: string; sinceDate?: Date }) =>
    conditionRepository.create(data),

  addMedication: (data: {
    userId: string;
    name: string;
    dose?: string;
    frequency?: string;
    startDate?: Date;
    endDate?: Date;
  }) => medicationRepository.create(data),

  addAllergy: (data: { userId: string; label: string }) => allergyRepository.create(data),

  addVital: (data: { userId: string; type: VitalType; valueText: string; measuredAt: Date }) =>
    vitalRepository.create(data),

  getSummary: async (userId: string) => {
    const [conditions, medications, allergies, vitals, recentRecords] = await Promise.all([
      conditionRepository.list(userId),
      medicationRepository.list(userId),
      allergyRepository.list(userId),
      vitalRepository.list(userId),
      recordRepository.recent(userId, 5),
    ]);

    const latestVitals = latestVitalsFromList(vitals);

    return { conditions, medications, allergies, latestVitals, recentRecords };
  },
};
