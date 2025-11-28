import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AgentStatus } from "@/components/AgentStatus";
import { ProcessingProgress } from "@/components/ProcessingProgress";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import {
  FileText,
  Cpu,
  DollarSign,
  CheckCircle2,
  Play,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { MainAgent } from "@/agents/MainAgent";
import { SalesAgentOutput, TechnicalAgentOutput, PricingAgentOutput, FinalResponse } from "@/agents/types";

export default function LiveDemo() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressStage, setProgressStage] = useState("");
  const [rfpUrls, setRfpUrls] = useState("");

  // State for agent outputs
  const [salesData, setSalesData] = useState<SalesAgentOutput | null>(null);
  const [technicalData, setTechnicalData] = useState<TechnicalAgentOutput | null>(null);
  const [pricingData, setPricingData] = useState<PricingAgentOutput | null>(null);
  const [finalResponse, setFinalResponse] = useState<FinalResponse | null>(null);

  const handleStartDemo = async () => {
    setIsProcessing(true);
    const mainAgent = new MainAgent();
    const urls = rfpUrls.split('\n').filter(url => url.trim() !== "");

    try {
      await mainAgent.runWorkflow((stage, data) => {
        console.log(`Stage: ${stage}`, data);
        setProgressStage(stage);

        switch (stage) {
          case "SALES_COMPLETE":
            setSalesData(data);
            setCurrentStep(1);
            toast({ title: "Sales Agent", description: "RFP Identified and Selected" });
            break;
          case "TECHNICAL_COMPLETE":
            setTechnicalData(data);
            setCurrentStep(3); // Skipping step 2 (extraction) as it's part of sales/tech in this flow
            toast({ title: "Technical Agent", description: "Product Matching Complete" });
            break;
          case "PRICING_COMPLETE":
            setPricingData(data);
            setCurrentStep(4);
            toast({ title: "Pricing Agent", description: "Cost Calculation Complete" });
            break;
          case "WORKFLOW_COMPLETE":
            setFinalResponse(data);
            setCurrentStep(5);
            toast({ title: "Main Agent", description: "Final Response Generated" });
            setIsProcessing(false);
            break;
        }
      }, urls);
    } catch (error) {
      console.error(error);
      setIsProcessing(false);
      toast({
        title: "Error",
        description: "Agent workflow failed.",
        variant: "destructive"
      });
    }
  };

  const handleGenerateResponse = () => {
    navigate("/final-response", { state: { data: finalResponse } });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="sticky top-16 z-40">
        <AgentStatus />
      </div>

      {/* Loading Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-card p-8 rounded-lg shadow-xl border-2 border-primary/50 max-w-md w-full mx-4">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-center">AI Agent Processing</h3>
              <p className="text-center text-muted-foreground">{progressStage.replace(/_/g, " ")}</p>
              <ProcessingProgress
                stages={[
                  { label: "Sales Agent Scanning...", duration: 1500 },
                  { label: "Technical Matching...", duration: 2000 },
                  { label: "Pricing Calculation...", duration: 1500 },
                  { label: "Finalizing...", duration: 1000 },
                ]}
              />
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="pt-24 pb-8 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-3xl mx-auto animate-fade-in-up">
            <Badge className="bg-primary/10 text-primary border-primary/20">
              <Sparkles className="w-3 h-3 mr-1" />
              Interactive Demo
            </Badge>
            <h1 className="text-5xl font-bold">Live RFP Processing Demo</h1>
            <p className="text-xl text-muted-foreground">
              Watch the Main Agent orchestrate specialized AI agents to process a complete RFP from start to finish in real-time
            </p>

            {/* Agent Timeline */}
            <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
              <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${currentStep >= 1 ? 'bg-agent-sales/20 border-agent-sales' : 'bg-muted/10 border-muted'}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${currentStep >= 1 ? 'bg-agent-sales' : 'bg-muted-foreground'}`}>1</div>
                <span className="text-sm font-medium">Sales Agent</span>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
              <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${currentStep >= 3 ? 'bg-agent-technical/20 border-agent-technical' : 'bg-muted/10 border-muted'}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${currentStep >= 3 ? 'bg-agent-technical' : 'bg-muted-foreground'}`}>2</div>
                <span className="text-sm font-medium">Technical Agent</span>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
              <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${currentStep >= 4 ? 'bg-agent-pricing/20 border-agent-pricing' : 'bg-muted/10 border-muted'}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${currentStep >= 4 ? 'bg-agent-pricing' : 'bg-muted-foreground'}`}>3</div>
                <span className="text-sm font-medium">Pricing Agent</span>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
              <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${currentStep >= 5 ? 'bg-agent-orchestrator/20 border-agent-orchestrator' : 'bg-muted/10 border-muted'}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${currentStep >= 5 ? 'bg-agent-orchestrator' : 'bg-muted-foreground'}`}>4</div>
                <span className="text-sm font-medium">Main Agent</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Demo */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-6xl space-y-12">

          {/* Start Button */}
          {currentStep === 0 && (
            <div className="flex justify-center">
              <Button
                variant="hero"
                size="lg"
                onClick={handleStartDemo}
                className="group text-lg px-8 py-6"
              >
                <Play className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
                Start Autonomous Workflow
              </Button>
            </div>
          )}

          {/* Step 1: Sales Agent Output */}
          {currentStep >= 1 && salesData && (
            <Card className="border-2 border-agent-sales/30 animate-fade-in-up">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-agent-sales/10 flex items-center justify-center">
                      <span className="text-xl font-bold text-agent-sales">1</span>
                    </div>
                    Sales Agent: RFP Selection
                  </CardTitle>
                  <CheckCircle2 className="w-6 h-6 text-status-complete" />
                </div>
                <CardDescription>
                  Identified {salesData.rfps_detected.length} potential RFPs. Selected best match.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted/30 rounded-lg border">
                  <h4 className="font-semibold mb-2">Selected RFP: {salesData.selected_rfp.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{salesData.selected_rfp.summary}</p>
                  <div className="flex gap-2">
                    <Badge variant="outline">Due: {salesData.selected_rfp.dueDate}</Badge>
                    <Badge variant="outline">ID: {salesData.selected_rfp.id}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Technical Agent Output */}
          {currentStep >= 3 && technicalData && (
            <Card className="border-2 border-agent-technical/30 animate-fade-in-up">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-agent-technical/10 flex items-center justify-center">
                      <span className="text-xl font-bold text-agent-technical">2</span>
                    </div>
                    Technical Agent: Product Matching
                  </CardTitle>
                  <CheckCircle2 className="w-6 h-6 text-status-complete" />
                </div>
                <CardDescription>
                  Analyzed specifications and matched with product database.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>RFP Item</TableHead>
                        <TableHead>Selected SKU</TableHead>
                        <TableHead>Match Score</TableHead>
                        <TableHead>Key Specs</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {technicalData.recommendations.map((rec, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium">{rec.rfp_item}</TableCell>
                          <TableCell className="font-bold text-primary">{rec.final_selected_sku}</TableCell>
                          <TableCell>
                            <Badge className={rec.spec_match >= 90 ? "bg-status-complete" : "bg-status-warning"}>
                              {rec.spec_match}%
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">
                            {JSON.stringify(rec.top_3_oem[0].specs)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Pricing Agent Output */}
          {currentStep >= 4 && pricingData && (
            <Card className="border-2 border-agent-pricing/30 animate-fade-in-up">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-agent-pricing/10 flex items-center justify-center">
                      <span className="text-xl font-bold text-agent-pricing">3</span>
                    </div>
                    Pricing Agent: Cost Calculation
                  </CardTitle>
                  <CheckCircle2 className="w-6 h-6 text-status-complete" />
                </div>
                <CardDescription>
                  Generated consolidated pricing table including testing services.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-6 bg-muted/30 rounded-lg border space-y-4">
                  {pricingData.pricing_table.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center pb-4 border-b last:border-0">
                      <div>
                        <p className="font-bold">{item.sku}</p>
                        <p className="text-sm text-muted-foreground">Unit Price: ₹{item.unit_price} | Test Cost: ₹{item.test_cost}</p>
                      </div>
                      <p className="text-xl font-bold">₹{item.total_cost.toLocaleString()}</p>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-4 border-t border-primary/20">
                    <p className="text-xl font-bold">Grand Total</p>
                    <p className="text-3xl font-bold text-agent-pricing">
                      ₹{pricingData.grand_total.toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Final Response */}
          {currentStep >= 5 && finalResponse && (
            <Card className="border-2 border-agent-orchestrator/30 animate-fade-in-up">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-agent-orchestrator/10 flex items-center justify-center">
                      <span className="text-xl font-bold text-agent-orchestrator">4</span>
                    </div>
                    Main Agent: Final Response
                  </CardTitle>
                  <CheckCircle2 className="w-6 h-6 text-status-complete" />
                </div>
                <CardDescription>
                  Workflow complete. Final proposal generated.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-status-complete/10 border border-status-complete/20 rounded-lg">
                  <p className="font-medium text-status-complete mb-2">Executive Summary</p>
                  <p className="text-sm">{finalResponse.executive_summary}</p>
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleGenerateResponse} className="bg-primary">
                    View Full Proposal PDF <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

        </div>
      </section>

      <Footer />
    </div>
  );
}
