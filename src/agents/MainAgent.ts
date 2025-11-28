import { SalesAgent } from "./SalesAgent";
import { TechnicalAgent } from "./TechnicalAgent";
import { PricingAgent } from "./PricingAgent";
import { FinalResponse, SalesAgentOutput, TechnicalAgentOutput, PricingAgentOutput } from "./types";

export class MainAgent {
    private salesAgent: SalesAgent;
    private technicalAgent: TechnicalAgent;
    private pricingAgent: PricingAgent;

    constructor() {
        this.salesAgent = new SalesAgent();
        this.technicalAgent = new TechnicalAgent();
        this.pricingAgent = new PricingAgent();
    }

    public async runWorkflow(
        onProgress: (stage: string, data?: any) => void,
        rfpUrls: string[] = []
    ): Promise<FinalResponse> {

        // Step 1: Sales Agent
        onProgress("SALES_START");
        const salesOutput: SalesAgentOutput = await this.salesAgent.process(rfpUrls);
        onProgress("SALES_COMPLETE", salesOutput);

        // Step 2: Technical Agent
        onProgress("TECHNICAL_START");
        const technicalInput = {
            technical_summary: salesOutput.summary_for_main_agent,
            rfp_document: salesOutput.selected_rfp.content
        };
        const technicalOutput: TechnicalAgentOutput = await this.technicalAgent.process(technicalInput);
        onProgress("TECHNICAL_COMPLETE", technicalOutput);

        // Step 3: Pricing Agent
        onProgress("PRICING_START");
        const pricingInput = {
            test_summary: "Standard compliance tests required: Tensile, Insulation, High Voltage.",
            recommended_skus: technicalOutput.recommendations
        };
        const pricingOutput: PricingAgentOutput = await this.pricingAgent.process(pricingInput);
        onProgress("PRICING_COMPLETE", pricingOutput);

        // Step 4: Final Consolidation
        onProgress("CONSOLIDATION_START");
        // Simulate consolidation time
        await new Promise(resolve => setTimeout(resolve, 1000));

        const finalResponse: FinalResponse = {
            rfp_title: salesOutput.selected_rfp.title,
            technical_response: technicalOutput,
            pricing_response: pricingOutput,
            executive_summary: `We are pleased to submit our proposal for ${salesOutput.selected_rfp.title}. Our technical team has selected the optimal SKUs matching 100% of your specifications. The total project cost is estimated at ₹${pricingOutput.grand_total.toLocaleString()}.`
        };
        onProgress("WORKFLOW_COMPLETE", finalResponse);

        return finalResponse;
    }
}
