import { PricingAgentInput, PricingAgentOutput } from "./types";

export class PricingAgent {
    public async process(input: PricingAgentInput): Promise<PricingAgentOutput> {
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        const pricingTable = input.recommended_skus.map(item => {
            // Mock pricing logic
            let unitPrice = 0;
            let testCost = 0;

            if (item.final_selected_sku === "AP-XLPE-95A") {
                unitPrice = 420; // per meter
                testCost = 9500; // total test cost
            } else {
                unitPrice = 400;
                testCost = 8000;
            }

            // Assuming quantity is 1200m based on the known mock RFP
            // In a real scenario, quantity would be passed in the input or extracted.
            const quantity = 1200;
            const totalCost = (unitPrice * quantity) + testCost;

            return {
                sku: item.final_selected_sku,
                unit_price: unitPrice,
                test_cost: testCost,
                total_cost: totalCost
            };
        });

        const grandTotal = pricingTable.reduce((sum, item) => sum + item.total_cost, 0);

        return {
            pricing_table: pricingTable,
            grand_total: grandTotal
        };
    }
}
