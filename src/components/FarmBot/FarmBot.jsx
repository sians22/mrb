import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FarmBotDashboard from './FarmBotDashboard';
import MemoryScanner from './MemoryScanner';
import PatternRecognition from './PatternRecognition';
import AutomationEngine from './AutomationEngine';
import VBNetWrapper from './VBNetWrapper';
import { 
  Bot, 
  Cpu, 
  Eye, 
  Settings, 
  Code,
  Activity,
  AlertTriangle
} from 'lucide-react';

const FarmBot = () => {
  const [detectedObjects, setDetectedObjects] = useState({
    monsters: [],
    items: [],
    players: [],
    npcs: []
  });
  const [patterns, setPatterns] = useState([]);
  const [botStatus, setBotStatus] = useState('stopped');
  const [systemHealth, setSystemHealth] = useState({
    memoryUsage: 0,
    cpuUsage: 0,
    networkLatency: 0,
    errors: 0
  });

  // Simulate system health monitoring
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemHealth(prev => ({
        memoryUsage: Math.min(100, prev.memoryUsage + (Math.random() - 0.5) * 5),
        cpuUsage: Math.min(100, prev.cpuUsage + (Math.random() - 0.5) * 10),
        networkLatency: Math.max(0, prev.networkLatency + (Math.random() - 0.5) * 20),
        errors: prev.errors + (Math.random() < 0.1 ? 1 : 0)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleObjectsDetected = (objects) => {
    setDetectedObjects(objects);
  };

  const handlePatternsDetected = (newPatterns) => {
    setPatterns(prev => [...newPatterns, ...prev].slice(0, 100));
  };

  const handleActionExecuted = (action) => {
    console.log('Action executed:', action);
  };

  const handleCodeGenerated = (code) => {
    console.log('VB.NET code generated:', code.length, 'characters');
  };

  const getHealthColor = (value, type) => {
    if (type === 'latency') {
      if (value < 50) return 'text-green-500';
      if (value < 100) return 'text-yellow-500';
      return 'text-red-500';
    }
    
    if (value < 50) return 'text-green-500';
    if (value < 80) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Bot className="w-8 h-8 text-blue-500" />
          <div>
            <h1 className="text-3xl font-bold">Mobile2Global Farm Bot</h1>
            <p className="text-muted-foreground">Advanced automation system for Unreal Engine 4.27 games</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-sm text-muted-foreground">System Health</div>
            <div className="flex items-center space-x-4">
              <div className="text-xs">
                <span className={getHealthColor(systemHealth.memoryUsage, 'memory')}>
                  Memory: {Math.round(systemHealth.memoryUsage)}%
                </span>
              </div>
              <div className="text-xs">
                <span className={getHealthColor(systemHealth.cpuUsage, 'cpu')}>
                  CPU: {Math.round(systemHealth.cpuUsage)}%
                </span>
              </div>
              <div className="text-xs">
                <span className={getHealthColor(systemHealth.networkLatency, 'latency')}>
                  Latency: {Math.round(systemHealth.networkLatency)}ms
                </span>
              </div>
            </div>
          </div>
          {systemHealth.errors > 0 && (
            <div className="flex items-center space-x-1 text-red-500">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm">{systemHealth.errors} errors</span>
            </div>
          )}
        </div>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard" className="flex items-center space-x-2">
            <Activity className="w-4 h-4" />
            <span>Dashboard</span>
          </TabsTrigger>
          <TabsTrigger value="memory" className="flex items-center space-x-2">
            <Cpu className="w-4 h-4" />
            <span>Memory Scanner</span>
          </TabsTrigger>
          <TabsTrigger value="patterns" className="flex items-center space-x-2">
            <Eye className="w-4 h-4" />
            <span>Pattern Recognition</span>
          </TabsTrigger>
          <TabsTrigger value="automation" className="flex items-center space-x-2">
            <Settings className="w-4 h-4" />
            <span>Automation</span>
          </TabsTrigger>
          <TabsTrigger value="vbnet" className="flex items-center space-x-2">
            <Code className="w-4 h-4" />
            <span>VB.NET Wrapper</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard">
          <FarmBotDashboard 
            detectedObjects={detectedObjects}
            patterns={patterns}
            systemHealth={systemHealth}
          />
        </TabsContent>

        <TabsContent value="memory">
          <MemoryScanner 
            onObjectsDetected={handleObjectsDetected}
            onProcessFound={(process) => console.log('Process found:', process)}
          />
        </TabsContent>

        <TabsContent value="patterns">
          <PatternRecognition 
            detectedObjects={detectedObjects}
            onPatternsDetected={handlePatternsDetected}
          />
        </TabsContent>

        <TabsContent value="automation">
          <AutomationEngine 
            detectedObjects={detectedObjects}
            patterns={patterns}
            onActionExecuted={handleActionExecuted}
          />
        </TabsContent>

        <TabsContent value="vbnet">
          <VBNetWrapper 
            onCodeGenerated={handleCodeGenerated}
          />
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>System Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Game Engine</h4>
              <p className="text-sm text-muted-foreground">Unreal Engine 4.27</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Target Language</h4>
              <p className="text-sm text-muted-foreground">VB.NET (.NET Framework 4.7.2+)</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Memory Access</h4>
              <p className="text-sm text-muted-foreground">Windows API (ReadProcessMemory)</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Input Method</h4>
              <p className="text-sm text-muted-foreground">Windows API (mouse_event, keybd_event)</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FarmBot;