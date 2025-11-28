import { RFP, SalesAgentOutput } from "./types";

export class SalesAgent {
    private mockRFPs: RFP[] = [
        {
            id: "RFP-2025-001",
            title: "Supply of 1100V XLPE Cables for Industrial Park",
            dueDate: "2025-03-15",
            summary: "Requirement for 1200m of 3C 95sqmm Aluminium XLPE Cable.",
            content: `
        Item: 1100V, 3C 95 sqmm Aluminium Cable
        Quantity: 1200 meters
        Insulation: XLPE
        Armouring: Aluminium
        Voltage: 1100V
        Size: 95 sqmm
        Standard: IS 7098 Part-II
        Tests: Tensile Strength Test, Insulation Resistance Test, High Voltage Test
      `
        },
        {
            id: "RFP-2025-002",
            title: "High Voltage Underground Cabling Project",
            dueDate: "2025-04-01",
            summary: "Procurement of 33kV cables for city infrastructure.",
            content: "Detailed specs for 33kV cables..."
        },
        {
            id: "RFP-2025-003",
            title: "Maintenance Supplies for Substation",
            dueDate: "2025-02-28",
            summary: "Various electrical consumables including control cables.",
            content: "List of consumables..."
        }
    ];

    public async process(rfpUrls: string[] = []): Promise<SalesAgentOutput> {
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // If URLs are provided, we can simulate that we found the RFP from one of them
        let source = "Internal Database";
        if (rfpUrls.length > 0) {
            source = `Scanned from ${rfpUrls[0]}`;
        }

        // Logic to select the "best" RFP (mocked: always select the first one for this demo)
        const selectedRFP = { ...this.mockRFPs[0], summary: `${this.mockRFPs[0].summary} (Source: ${source})` };

        return {
            rfps_detected: this.mockRFPs,
            selected_rfp: selectedRFP,
            summary_for_main_agent: `Selected RFP: ${selectedRFP.title}. Due: ${selectedRFP.dueDate}. Key Requirement: ${selectedRFP.summary}`
        };
    }
}
