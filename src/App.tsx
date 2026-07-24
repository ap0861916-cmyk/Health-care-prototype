/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  DailyUACRecord,
  KPISummary,
  ModelType,
  ScenarioConfig,
} from './types';
import { initialHistoricalData } from './data/uacData';
import {
  calculateScenarioResults,
  decomposeTimeSeries,
  generateForecast,
} from './utils/forecasting';
import { Header, TabType } from './components/Header';
import { KPICards } from './components/KPICards';
import { CareLoadForecastChart } from './components/CareLoadForecastChart';
import { DischargeDemandPanel } from './components/DischargeDemandPanel';
import { ModelComparisonView } from './components/ModelComparisonView';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { ExecutiveBriefingModal } from './components/ExecutiveBriefingModal';
import { AIChatAssistant } from './components/AIChatAssistant';
import { TechnicalDocView } from './components/TechnicalDocView';
import { DatasetExplorer } from './components/DatasetExplorer';
import { JobPortalView } from './components/JobPortalView';
import { FAQView } from './components/FAQView';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [historicalData, setHistoricalData] = useState<DailyUACRecord[]>(initialHistoricalData);
  const [selectedModel, setSelectedModel] = useState<ModelType>('sarima');
  const [horizonDays, setHorizonDays] = useState<number>(14);

  // Scenario Simulator Configuration
  const [scenarioConfig, setScenarioConfig] = useState<ScenarioConfig>({
    intakeSurgePercent: 0,
    dischargeBottleneckPercent: 0,
    policyEnforcementFactor: 1.0,
    licensedCapacity: 12000,
    sponsorVerificationDays: 28,
  });

  // Modal & Slide-Over Drawer States
  const [isAIBriefingOpen, setIsAIBriefingOpen] = useState<boolean>(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState<boolean>(false);

  // Analytical Calculations
  const forecastResult = useMemo(() => {
    return generateForecast(historicalData, horizonDays, selectedModel, scenarioConfig);
  }, [historicalData, horizonDays, selectedModel, scenarioConfig]);

  const decompositionData = useMemo(() => {
    return decomposeTimeSeries(historicalData);
  }, [historicalData]);

  const scenarioResult = useMemo(() => {
    return calculateScenarioResults(forecastResult.forecastPoints, scenarioConfig);
  }, [forecastResult.forecastPoints, scenarioConfig]);

  // Derived Key Performance Indicators
  const kpis: KPISummary = useMemo(() => {
    const lastRecord = historicalData[historicalData.length - 1];
    const prev7Record = historicalData[historicalData.length - 8] || lastRecord;

    const careLoadTrendChange = Math.round(
      ((lastRecord.inHHSCare - prev7Record.inHHSCare) / prev7Record.inHHSCare) * 100
    );

    const activeModelMetrics =
      forecastResult.modelMetricsList.find((m) => m.modelType === selectedModel) ||
      forecastResult.modelMetricsList[0];

    return {
      currentCareLoad: lastRecord.inHHSCare,
      careLoadTrendChange,
      dailyIntake: lastRecord.transferredOutCBP,
      dailyDischarges: lastRecord.dischargedHHS,
      netFlowPressure: lastRecord.netPressure,
      projected14dPeak: scenarioResult.peakCareLoad,
      forecastAccuracyMAPE: activeModelMetrics.mape,
      surgeLeadTime: scenarioResult.surgeLeadTimeDays,
      capacityBreachRisk: scenarioResult.capacityBreachProbability,
      licensedCapacity: scenarioConfig.licensedCapacity,
    };
  }, [historicalData, forecastResult, selectedModel, scenarioResult, scenarioConfig]);

  const resetScenarioConfig = () => {
    setScenarioConfig({
      intakeSurgePercent: 0,
      dischargeBottleneckPercent: 0,
      policyEnforcementFactor: 1.0,
      licensedCapacity: 12000,
      sponsorVerificationDays: 28,
    });
  };

  const handleCustomDataUpload = (newData: DailyUACRecord[]) => {
    setHistoricalData(newData);
  };

  const handleResetData = () => {
    setHistoricalData(initialHistoricalData);
  };

  const activeModelObj = forecastResult.modelMetricsList.find((m) => m.modelType === selectedModel);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white flex flex-col">
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAIBriefing={() => setIsAIBriefingOpen(true)}
        onOpenAIChat={() => setIsAIChatOpen(true)}
        capacityBreachRisk={kpis.capacityBreachRisk}
        currentCareLoad={kpis.currentCareLoad}
        licensedCapacity={kpis.licensedCapacity}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {/* KPI Summary Cards Bar (Shown on Dashboard, Forecast, Discharge, Comparison, Scenario views) */}
        {['dashboard', 'forecast', 'discharge', 'comparison', 'scenario'].includes(activeTab) && (
          <KPICards
            kpis={kpis}
            selectedModelName={activeModelObj ? activeModelObj.modelName : selectedModel}
            horizonDays={horizonDays}
            onSelectTab={setActiveTab}
          />
        )}

        {/* Tab 1: Dashboard View (Main Overview combining chart + discharge + scenario simulator) */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <CareLoadForecastChart
              forecastPoints={forecastResult.forecastPoints}
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
              horizonDays={horizonDays}
              setHorizonDays={setHorizonDays}
              licensedCapacity={scenarioConfig.licensedCapacity}
              onOpenBriefing={() => setIsAIBriefingOpen(true)}
            />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <DischargeDemandPanel forecastPoints={forecastResult.forecastPoints} />
              <ScenarioSimulator
                config={scenarioConfig}
                setConfig={setScenarioConfig}
                results={scenarioResult}
                onReset={resetScenarioConfig}
              />
            </div>
          </div>
        )}

        {/* Tab 2: Care Load Forecast Chart Focus View */}
        {activeTab === 'forecast' && (
          <div className="animate-in fade-in duration-200">
            <CareLoadForecastChart
              forecastPoints={forecastResult.forecastPoints}
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
              horizonDays={horizonDays}
              setHorizonDays={setHorizonDays}
              licensedCapacity={scenarioConfig.licensedCapacity}
              onOpenBriefing={() => setIsAIBriefingOpen(true)}
            />
          </div>
        )}

        {/* Tab 3: Discharge Demand Panel Focus View */}
        {activeTab === 'discharge' && (
          <div className="animate-in fade-in duration-200">
            <DischargeDemandPanel forecastPoints={forecastResult.forecastPoints} />
          </div>
        )}

        {/* Tab 4: Model Comparison Matrix & Time-Series Decomposition */}
        {activeTab === 'comparison' && (
          <div className="animate-in fade-in duration-200">
            <ModelComparisonView
              modelMetricsList={forecastResult.modelMetricsList}
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
              decompositionData={decompositionData}
            />
          </div>
        )}

        {/* Tab 5: Scenario Simulator Sandbox */}
        {activeTab === 'scenario' && (
          <div className="animate-in fade-in duration-200">
            <ScenarioSimulator
              config={scenarioConfig}
              setConfig={setScenarioConfig}
              results={scenarioResult}
              onReset={resetScenarioConfig}
            />
          </div>
        )}

        {/* Tab 6: Technical Documentation */}
        {activeTab === 'documentation' && (
          <div className="animate-in fade-in duration-200">
            <TechnicalDocView />
          </div>
        )}

        {/* Tab 7: Dataset Explorer & CSV Upload */}
        {activeTab === 'dataset' && (
          <div className="animate-in fade-in duration-200">
            <DatasetExplorer
              data={historicalData}
              onUploadCustomData={handleCustomDataUpload}
              onResetData={handleResetData}
            />
          </div>
        )}

        {/* Tab 8: Job Portal */}
        {activeTab === 'jobs' && (
          <div className="animate-in fade-in duration-200">
            <JobPortalView />
          </div>
        )}

        {/* Tab 9: FAQs */}
        {activeTab === 'faqs' && (
          <div className="animate-in fade-in duration-200">
            <FAQView />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 text-slate-500 py-6 text-xs text-center mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            © {new Date().getFullYear()} U.S. Department of Health and Human Services (HHS) & Unified Mentor.
            Unaccompanied Alien Children (UAC) Predictive Analytics Division.
          </p>
          <div className="flex items-center gap-4 text-slate-400">
            <button onClick={() => setActiveTab('documentation')} className="hover:underline cursor-pointer">
              Technical Documentation
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('faqs')} className="hover:underline cursor-pointer">
              FAQs
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('jobs')} className="hover:underline cursor-pointer">
              Job Portal
            </button>
          </div>
        </div>
      </footer>

      {/* AI Executive Briefing Modal */}
      <ExecutiveBriefingModal
        isOpen={isAIBriefingOpen}
        onClose={() => setIsAIBriefingOpen(false)}
        kpis={kpis}
        modelName={activeModelObj ? activeModelObj.modelName : selectedModel}
        horizonDays={horizonDays}
        surgePercent={scenarioConfig.intakeSurgePercent}
        capacityThreshold={scenarioConfig.licensedCapacity}
      />

      {/* AI Assistant Chat Drawer */}
      <AIChatAssistant
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        kpis={kpis}
        selectedModel={selectedModel}
        horizonDays={horizonDays}
      />
    </div>
  );
}
