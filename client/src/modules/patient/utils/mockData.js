/**
 * High-Fidelity Clinical Node Generator
 * Generates SHA-256 referenceable clinical telemetry for enterprise surveillance.
 */

const SEVERITIES = ['low', 'moderate', 'high'];
const EVENT_TYPES = ['consultation', 'lab', 'medication'];
const TITLES = {
    consultation: ['Cardiac Stress Test', 'Neurological Screening', 'Annual Physical Exam', 'Dermatology Consult', 'Psychology Eval', 'Acute Bronchitis', 'Lumbar Strain'],
    lab: ['Lipid Panel Analysis', 'Hemoglobin A1C', 'Chest X-Ray', 'ECG - 12 Lead', 'CBC with Diff', 'Urinalysis Screen', 'Vitamin D Deficiency'],
    medication: ['Metformin 500mg', 'Lisinopril 10mg', 'Atorvastatin 20mg', 'Amoxicillin 500mg', 'Sertraline 50mg', 'Napoleon 500mg', 'Ventolin HFA']
};

export const generateMockData = (count = 60) => {
    const records = [];
    const now = new Date();

    for (let i = 0; i < count; i++) {
        const type = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)];
        const title = TITLES[type][Math.floor(Math.random() * TITLES[type].length)].toUpperCase();
        const severity = SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)];
        const date = new Date(now);
        date.setDate(date.getDate() - Math.floor(Math.random() * 60)); // random last 60 days

        records.push({
            _id: `EVT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            title,
            event_type: type,
            severity,
            notes: `CLINICAL TELEMETRY STREAM FOR ${title}. NODE AUTHENTICATED BY CENTRAL REGISTRY.`,
            created_at: date.toISOString(),
            flagged: severity === 'high' && Math.random() > 0.5
        });
    }

    // Sort by date descending
    return records.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
};
