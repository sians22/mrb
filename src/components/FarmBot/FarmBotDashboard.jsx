import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { 
  Play, 
  Pause, 
  Square, 
  Settings, 
  Target, 
  Shield, 
  Zap, 
  MapPin,
  Clock,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';

const FarmBotDashboard = () => {
  const [botStatus, setBotStatus] = useState('stopped'); // stopped, running, paused
  const [gameProcess, setGameProcess] = useState(null);
  const [botConfig, setBotConfig] = useState({
    // General Settings
    autoStart: false,
    restartOnDisconnect: true,
    maxRunTime: 8, // hours
    
    // Farming Settings
    targetMonsters: ['Goblin', 'Orc', 'Wolf'],
    minMonsterLevel: 1,
    maxMonsterLevel: 50,
    farmingRadius: 100,
    autoLoot: true,
    autoSell: false,
    autoRepair: true,
    
    // Combat Settings
    autoAttack: true,
    skillRotation: true,
    usePotions: true,
    potionThreshold: 30, // %
    escapeHealth: 20, // %
    
    // Movement Settings
    pathfinding: true,
    avoidObstacles: true,
    returnToSpawn: true,
    spawnLocation: { x: 0, y: 0, z: 0 },
    
    // Safety Settings
    antiDetection: true,
    randomDelay: true,
    humanLikeMovement: true,
    maxConsecutiveActions: 5,
    
    // Advanced Settings
    memoryScanInterval: 100, // ms
    patternRecognition: true,
    debugMode: false
  });

  const [botStats, setBotStats] = useState({
    runtime: '00:00:00',
    monstersKilled: 0,
    itemsLooted: 0,
    experienceGained: 0,
    goldEarned: 0,
    deaths: 0,
    errors: 0
  });

  const [detectedObjects, setDetectedObjects] = useState([]);
  const [logMessages, setLogMessages] = useState([]);

  // Simulate bot status updates
  useEffect(() => {
    let interval;
    if (botStatus === 'running') {
      interval = setInterval(() => {
        setBotStats(prev => ({
          ...prev,
          runtime: new Date(Date.now() - Date.now() + 3600000).toISOString().substr(11, 8),
          monstersKilled: prev.monstersKilled + Math.floor(Math.random() * 3),
          itemsLooted: prev.itemsLooted + Math.floor(Math.random() * 2),
          experienceGained: prev.experienceGained + Math.floor(Math.random() * 100)
        }));
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [botStatus]);

  const handleStartBot = () => {
    setBotStatus('running');
    addLogMessage('Bot started successfully', 'success');
  };

  const handlePauseBot = () => {
    setBotStatus('paused');
    addLogMessage('Bot paused', 'warning');
  };

  const handleStopBot = () => {
    setBotStatus('stopped');
    addLogMessage('Bot stopped', 'info');
  };

  const addLogMessage = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogMessages(prev => [...prev.slice(-99), { timestamp, message, type }]);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'stopped': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running': return <CheckCircle className="w-4 h-4" />;
      case 'paused': return <AlertTriangle className="w-4 h-4" />;
      case 'stopped': return <XCircle className="w-4 h-4" />;
      default: return <XCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Mobile2Global Farm Bot</h1>
        <div className="flex items-center space-x-4">
          <Badge className={`${getStatusColor(botStatus)} text-white`}>
            {getStatusIcon(botStatus)}
            <span className="ml-2 capitalize">{botStatus}</span>
          </Badge>
          <div className="flex space-x-2">
            <Button 
              onClick={handleStartBot} 
              disabled={botStatus === 'running'}
              className="bg-green-600 hover:bg-green-700"
            >
              <Play className="w-4 h-4 mr-2" />
              Start
            </Button>
            <Button 
              onClick={handlePauseBot} 
              disabled={botStatus !== 'running'}
              variant="outline"
            >
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </Button>
            <Button 
              onClick={handleStopBot} 
              disabled={botStatus === 'stopped'}
              variant="destructive"
            >
              <Square className="w-4 h-4 mr-2" />
              Stop
            </Button>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="farming">Farming</TabsTrigger>
          <TabsTrigger value="combat">Combat</TabsTrigger>
          <TabsTrigger value="safety">Safety</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Runtime</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{botStats.runtime}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monsters Killed</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{botStats.monstersKilled}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Items Looted</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{botStats.itemsLooted}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Experience</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{botStats.experienceGained.toLocaleString()}</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Game Process Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Process ID:</span>
                    <span className="font-mono">{gameProcess?.pid || 'Not Found'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Memory Base:</span>
                    <span className="font-mono">{gameProcess?.baseAddress || '0x00000000'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge variant={gameProcess ? 'default' : 'destructive'}>
                      {gameProcess ? 'Connected' : 'Disconnected'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Detected Objects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Monsters:</span>
                    <span>{detectedObjects.filter(obj => obj.type === 'monster').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Items:</span>
                    <span>{detectedObjects.filter(obj => obj.type === 'item').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Players:</span>
                    <span>{detectedObjects.filter(obj => obj.type === 'player').length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="farming" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Farming Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="targetMonsters">Target Monsters</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select monsters" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="goblin">Goblin</SelectItem>
                      <SelectItem value="orc">Orc</SelectItem>
                      <SelectItem value="wolf">Wolf</SelectItem>
                      <SelectItem value="spider">Spider</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="farmingRadius">Farming Radius: {botConfig.farmingRadius}m</Label>
                  <Slider
                    value={[botConfig.farmingRadius]}
                    onValueChange={([value]) => setBotConfig(prev => ({ ...prev, farmingRadius: value }))}
                    min={10}
                    max={500}
                    step={10}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="minLevel">Min Monster Level</Label>
                  <Input
                    id="minLevel"
                    type="number"
                    value={botConfig.minMonsterLevel}
                    onChange={(e) => setBotConfig(prev => ({ ...prev, minMonsterLevel: parseInt(e.target.value) }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxLevel">Max Monster Level</Label>
                  <Input
                    id="maxLevel"
                    type="number"
                    value={botConfig.maxMonsterLevel}
                    onChange={(e) => setBotConfig(prev => ({ ...prev, maxMonsterLevel: parseInt(e.target.value) }))}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="autoLoot"
                    checked={botConfig.autoLoot}
                    onCheckedChange={(checked) => setBotConfig(prev => ({ ...prev, autoLoot: checked }))}
                  />
                  <Label htmlFor="autoLoot">Auto Loot Items</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="autoSell"
                    checked={botConfig.autoSell}
                    onCheckedChange={(checked) => setBotConfig(prev => ({ ...prev, autoSell: checked }))}
                  />
                  <Label htmlFor="autoSell">Auto Sell Items</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="autoRepair"
                    checked={botConfig.autoRepair}
                    onCheckedChange={(checked) => setBotConfig(prev => ({ ...prev, autoRepair: checked }))}
                  />
                  <Label htmlFor="autoRepair">Auto Repair Equipment</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="combat" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Combat Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="autoAttack"
                    checked={botConfig.autoAttack}
                    onCheckedChange={(checked) => setBotConfig(prev => ({ ...prev, autoAttack: checked }))}
                  />
                  <Label htmlFor="autoAttack">Auto Attack</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="skillRotation"
                    checked={botConfig.skillRotation}
                    onCheckedChange={(checked) => setBotConfig(prev => ({ ...prev, skillRotation: checked }))}
                  />
                  <Label htmlFor="skillRotation">Skill Rotation</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="usePotions"
                    checked={botConfig.usePotions}
                    onCheckedChange={(checked) => setBotConfig(prev => ({ ...prev, usePotions: checked }))}
                  />
                  <Label htmlFor="usePotions">Use Potions</Label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="potionThreshold">Potion Threshold: {botConfig.potionThreshold}%</Label>
                  <Slider
                    value={[botConfig.potionThreshold]}
                    onValueChange={([value]) => setBotConfig(prev => ({ ...prev, potionThreshold: value }))}
                    min={10}
                    max={90}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="escapeHealth">Escape Health: {botConfig.escapeHealth}%</Label>
                  <Slider
                    value={[botConfig.escapeHealth]}
                    onValueChange={([value]) => setBotConfig(prev => ({ ...prev, escapeHealth: value }))}
                    min={5}
                    max={50}
                    step={5}
                    className="w-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="safety" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Safety & Anti-Detection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="antiDetection"
                    checked={botConfig.antiDetection}
                    onCheckedChange={(checked) => setBotConfig(prev => ({ ...prev, antiDetection: checked }))}
                  />
                  <Label htmlFor="antiDetection">Anti-Detection Mode</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="randomDelay"
                    checked={botConfig.randomDelay}
                    onCheckedChange={(checked) => setBotConfig(prev => ({ ...prev, randomDelay: checked }))}
                  />
                  <Label htmlFor="randomDelay">Random Delays</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="humanLikeMovement"
                    checked={botConfig.humanLikeMovement}
                    onCheckedChange={(checked) => setBotConfig(prev => ({ ...prev, humanLikeMovement: checked }))}
                  />
                  <Label htmlFor="humanLikeMovement">Human-like Movement</Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxActions">Max Consecutive Actions: {botConfig.maxConsecutiveActions}</Label>
                <Slider
                  value={[botConfig.maxConsecutiveActions]}
                  onValueChange={([value]) => setBotConfig(prev => ({ ...prev, maxConsecutiveActions: value }))}
                  min={1}
                  max={20}
                  step={1}
                  className="w-full"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Bot Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96 overflow-y-auto bg-black text-green-400 p-4 rounded-lg font-mono text-sm">
                {logMessages.map((log, index) => (
                  <div key={index} className="mb-1">
                    <span className="text-gray-500">[{log.timestamp}]</span>
                    <span className={`ml-2 ${
                      log.type === 'error' ? 'text-red-400' :
                      log.type === 'warning' ? 'text-yellow-400' :
                      log.type === 'success' ? 'text-green-400' :
                      'text-blue-400'
                    }`}>
                      {log.message}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FarmBotDashboard;