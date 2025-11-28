import { TechnicalAgentInput, TechnicalAgentOutput } from "./types";

export class TechnicalAgent {
    public async process(input: TechnicalAgentInput): Promise<TechnicalAgentOutput> {
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Mock logic: Parse the input string to "find" items
        // In a real app, this would use an LLM or regex to extract specs.
        // For this demo, we assume the input corresponds to our known mock RFP.

        const recommendations = [
            {
                rfp_item: "1100V, 3C 95 sqmm Aluminium Cable",
                top_3_oem: [
                    {
                        sku: "AP-XLPE-95A",
                        specs: { insulation: "XLPE", armouring: "Aluminium", voltage: "1100V", size: "95 sqmm" },
                        match_score: 100
                    },
                    {
                        sku: "AP-XLPE-95C",
                        specs: { insulation: "XLPE", armouring: "Copper", voltage: "1100V", size: "95 sqmm" },
                        match_score: 87
                    },
                    {
                        sku: "AP-PVC-95A",
                        specs: { insulation: "PVC", armouring: "Aluminium", voltage: "1100V", size: "95 sqmm" },
                        match_score: 78
                    }
                ],
                spec_match: 100,
                final_selected_sku: "AP-XLPE-95A"
            }
        ];

        return {
            scope_of_supply: ["1100V, 3C 95 sqmm Aluminium Cable"],
            recommendations: recommendations
        };
    }
}
