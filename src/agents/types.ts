export interface RFP {
  id: string;
  title: string;
  dueDate: string;
  summary: string;
  content: string; // Full text content for simulation
}

export interface SalesAgentOutput {
  rfps_detected: RFP[];
  selected_rfp: RFP;
  summary_for_main_agent: string;
}

export interface TechnicalAgentInput {
  technical_summary: string;
  rfp_document: string;
}

export interface ProductMatch {
  rfp_item: string;
  top_3_oem: {
    sku: string;
    specs: any;
    match_score: number;
  }[];
  spec_match: number; // Percentage of the selected item
  final_selected_sku: string;
}

export interface TechnicalAgentOutput {
  scope_of_supply: string[];
  recommendations: ProductMatch[];
}

export interface PricingAgentInput {
  test_summary: string;
  recommended_skus: ProductMatch[];
}

export interface PricingItem {
  sku: string;
  unit_price: number;
  test_cost: number;
  total_cost: number;
}

export interface PricingAgentOutput {
  pricing_table: PricingItem[];
  grand_total: number;
}

export interface FinalResponse {
  rfp_title: string;
  technical_response: TechnicalAgentOutput;
  pricing_response: PricingAgentOutput;
  executive_summary: string;
}
