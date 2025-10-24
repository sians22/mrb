import React, { useState, useEffect, useRef } from 'react';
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
  AlertTriangle,
  CheckCircle,
  XCircle,
  Bot,
  Sword,
  Shield as ShieldIcon,
  Heart,
  Coins,
  Package
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const FarmBotDashboard = () => {
  const { toast } = useToast();
  const [isRunning, setIsRunning] = useState(false);
  const [botStatus, setBotStatus] = useState('stopped');
  const [currentTarget, setCurrentTarget] = useState(null);
  const [stats, setStats] = useState({
    monstersKilled: 0,
    itemsCollected: 0,
    experienceGained: 0,
    goldEarned: 0,
    runtime: '00:00:00'
  });
  const [settings, setSettings] = useState({
    // General Settings
    autoAttack: true,
    autoPickup: true,
    autoUsePotion: true,
    autoUseSkill: true,
    autoSellItems: false,
    autoRepair: true,
    
    // Safety Settings
    healthThreshold: 70,
    manaThreshold: 50,
    emergencyTeleport: true,
    antiDetection: true,
    randomDelay: true,
    
    // Farming Settings
    farmingMode: 'aggressive', // aggressive, balanced, safe
    targetLevel: 'same', // same, lower, higher, any
    maxDistance: 100,
    respawnTime: 5000,
    
    // Advanced Settings
    memoryScanning: true,
    processName: 'mobile2bglobal.exe',
    windowTitle: 'Mobile2BGlobal',
    injectionMethod: 'dll', // dll, memory, external
  });

  const [farmingAreas, setFarmingAreas] = useState([
    { id: 1, name: 'Goblin Cave', level: '1-10', monsters: ['Goblin', 'Goblin Warrior'], status: 'available' },
    { id: 2, name: 'Wolf Forest', level: '5-15', monsters: ['Wolf', 'Dire Wolf'], status: 'available' },
    { id: 3, name: 'Orc Valley', level: '10-20', monsters: ['Orc', 'Orc Warrior'], status: 'available' },
    { id: 4, name: 'Dragon Cave', level: '20+', monsters: ['Dragon', 'Dragon Lord'], status: 'locked' },
  ]);

  const [selectedArea, setSelectedArea] = useState(1);
  const [logMessages, setLogMessages] = useState([]);
  const logRef = useRef(null);

  // Simulate bot runtime
  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setStats(prev => ({
          ...prev,
          monstersKilled: prev.monstersKilled + Math.floor(Math.random() * 3),
          itemsCollected: prev.itemsCollected + Math.floor(Math.random() * 2),
          experienceGained: prev.experienceGained + Math.floor(Math.random() * 100),
          goldEarned: prev.goldEarned + Math.floor(Math.random() * 50),
        }));
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  // Runtime timer
  useEffect(() => {
    let interval;
    if (isRunning) {
      const startTime = Date.now();
      interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const hours = Math.floor(elapsed / 3600000);
        const minutes = Math.floor((elapsed % 3600000) / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        setStats(prev => ({
          ...prev,
          runtime: `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const addLogMessage = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogMessages(prev => [...prev.slice(-99), { message, type, timestamp }]);
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  };

  const startBot = () => {
    setIsRunning(true);
    setBotStatus('running');
    addLogMessage('Farm bot started successfully', 'success');
    toast({
      title: "Bot Started",
      description: "Farm bot is now running and monitoring the game.",
    });
  };

  const stopBot = () => {
    setIsRunning(false);
    setBotStatus('stopped');
    addLogMessage('Farm bot stopped', 'warning');
    toast({
      title: "Bot Stopped",
      description: "Farm bot has been stopped.",
    });
  };

  const pauseBot = () => {
    setIsRunning(false);
    setBotStatus('paused');
    addLogMessage('Farm bot paused', 'info');
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    addLogMessage(`Setting updated: ${key} = ${value}`, 'info');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'stopped': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getLogColor = (type) => {
    switch (type) {
      case 'success': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      default: return 'text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Bot className="h-8 w-8 text-blue-400" />
            <div>
              <h1 className="text-3xl font-bold">Mobile2BGlobal Farm Bot</h1>
              <p className="text-gray-400">Advanced farming automation for Unreal Engine 4.27</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className={`${getStatusColor(botStatus)} text-white`}>
              {botStatus.toUpperCase()}
            </Badge>
            <div className="flex space-x-2">
              {!isRunning ? (
                <Button onClick={startBot} className="bg-green-600 hover:bg-green-700">
                  <Play className="h-4 w-4 mr-2" />
                  Start Bot
                </Button>
              ) : (
                <>
                  <Button onClick={pauseBot} className="bg-yellow-600 hover:bg-yellow-700">
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </Button>
                  <Button onClick={stopBot} className="bg-red-600 hover:bg-red-700">
                    <Square className="h-4 w-4 mr-2" />
                    Stop
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Stats Cards */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">COMBAT STATS</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Sword className="h-4 w-4 text-red-400" />
                    <span className="text-sm">Monsters Killed</span>
                  </div>
                  <span className="font-bold text-red-400">{stats.monstersKilled}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Package className="h-4 w-4 text-blue-400" />
                    <span className="text-sm">Items Collected</span>
                  </div>
                  <span className="font-bold text-blue-400">{stats.itemsCollected}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Zap className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm">Experience</span>
                  </div>
                  <span className="font-bold text-yellow-400">{stats.experienceGained.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Coins className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">Gold Earned</span>
                  </div>
                  <span className="font-bold text-yellow-500">{stats.goldEarned.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">RUNTIME INFO</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Runtime</span>
                  </div>
                  <span className="font-bold text-green-400">{stats.runtime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-purple-400" />
                    <span className="text-sm">Current Target</span>
                  </div>
                  <span className="font-bold text-purple-400">
                    {currentTarget || 'None'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-blue-400" />
                    <span className="text-sm">Farming Area</span>
                  </div>
                  <span className="font-bold text-blue-400">
                    {farmingAreas.find(area => area.id === selectedArea)?.name || 'None'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">SAFETY STATUS</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Heart className="h-4 w-4 text-red-400" />
                    <span className="text-sm">Health</span>
                  </div>
                  <span className="font-bold text-red-400">85%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ShieldIcon className="h-4 w-4 text-blue-400" />
                    <span className="text-sm">Mana</span>
                  </div>
                  <span className="font-bold text-blue-400">72%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Anti-Detection</span>
                  </div>
                  <span className="font-bold text-green-400">Active</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="settings" className="space-y-6">
          <TabsList className="bg-gray-800">
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="farming">Farming Areas</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
            <TabsTrigger value="logs">Logs</TabsTrigger>
          </TabsList>

          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg">General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoAttack">Auto Attack</Label>
                    <Switch
                      id="autoAttack"
                      checked={settings.autoAttack}
                      onCheckedChange={(checked) => handleSettingChange('autoAttack', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoPickup">Auto Pickup</Label>
                    <Switch
                      id="autoPickup"
                      checked={settings.autoPickup}
                      onCheckedChange={(checked) => handleSettingChange('autoPickup', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoUsePotion">Auto Use Potion</Label>
                    <Switch
                      id="autoUsePotion"
                      checked={settings.autoUsePotion}
                      onCheckedChange={(checked) => handleSettingChange('autoUsePotion', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoUseSkill">Auto Use Skills</Label>
                    <Switch
                      id="autoUseSkill"
                      checked={settings.autoUseSkill}
                      onCheckedChange={(checked) => handleSettingChange('autoUseSkill', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoSellItems">Auto Sell Items</Label>
                    <Switch
                      id="autoSellItems"
                      checked={settings.autoSellItems}
                      onCheckedChange={(checked) => handleSettingChange('autoSellItems', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoRepair">Auto Repair</Label>
                    <Switch
                      id="autoRepair"
                      checked={settings.autoRepair}
                      onCheckedChange={(checked) => handleSettingChange('autoRepair', checked)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg">Safety Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Health Threshold (%)</Label>
                    <div className="flex items-center space-x-4">
                      <Slider
                        value={[settings.healthThreshold]}
                        onValueChange={([value]) => handleSettingChange('healthThreshold', value)}
                        max={100}
                        min={10}
                        step={5}
                        className="flex-1"
                      />
                      <span className="w-12 text-sm">{settings.healthThreshold}%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Mana Threshold (%)</Label>
                    <div className="flex items-center space-x-4">
                      <Slider
                        value={[settings.manaThreshold]}
                        onValueChange={([value]) => handleSettingChange('manaThreshold', value)}
                        max={100}
                        min={10}
                        step={5}
                        className="flex-1"
                      />
                      <span className="w-12 text-sm">{settings.manaThreshold}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="emergencyTeleport">Emergency Teleport</Label>
                    <Switch
                      id="emergencyTeleport"
                      checked={settings.emergencyTeleport}
                      onCheckedChange={(checked) => handleSettingChange('emergencyTeleport', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="antiDetection">Anti-Detection</Label>
                    <Switch
                      id="antiDetection"
                      checked={settings.antiDetection}
                      onCheckedChange={(checked) => handleSettingChange('antiDetection', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="randomDelay">Random Delay</Label>
                    <Switch
                      id="randomDelay"
                      checked={settings.randomDelay}
                      onCheckedChange={(checked) => handleSettingChange('randomDelay', checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="farming" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg">Farming Areas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {farmingAreas.map((area) => (
                    <div
                      key={area.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedArea === area.id
                          ? 'border-blue-500 bg-blue-900/20'
                          : area.status === 'locked'
                          ? 'border-gray-600 bg-gray-700/50 cursor-not-allowed opacity-50'
                          : 'border-gray-600 bg-gray-700/50 hover:border-gray-500'
                      }`}
                      onClick={() => area.status !== 'locked' && setSelectedArea(area.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{area.name}</h3>
                        <Badge variant={area.status === 'locked' ? 'secondary' : 'default'}>
                          {area.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-400 mb-2">Level: {area.level}</p>
                      <div className="space-y-1">
                        <p className="text-xs text-gray-500">Monsters:</p>
                        <div className="flex flex-wrap gap-1">
                          {area.monsters.map((monster, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {monster}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg">Farming Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="farmingMode">Farming Mode</Label>
                    <Select
                      value={settings.farmingMode}
                      onValueChange={(value) => handleSettingChange('farmingMode', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aggressive">Aggressive</SelectItem>
                        <SelectItem value="balanced">Balanced</SelectItem>
                        <SelectItem value="safe">Safe</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="targetLevel">Target Level</Label>
                    <Select
                      value={settings.targetLevel}
                      onValueChange={(value) => handleSettingChange('targetLevel', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="same">Same Level</SelectItem>
                        <SelectItem value="lower">Lower Level</SelectItem>
                        <SelectItem value="higher">Higher Level</SelectItem>
                        <SelectItem value="any">Any Level</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Max Distance</Label>
                    <div className="flex items-center space-x-4">
                      <Slider
                        value={[settings.maxDistance]}
                        onValueChange={([value]) => handleSettingChange('maxDistance', value)}
                        max={500}
                        min={50}
                        step={25}
                        className="flex-1"
                      />
                      <span className="w-16 text-sm">{settings.maxDistance}m</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Respawn Time (ms)</Label>
                    <div className="flex items-center space-x-4">
                      <Slider
                        value={[settings.respawnTime]}
                        onValueChange={([value]) => handleSettingChange('respawnTime', value)}
                        max={10000}
                        min={1000}
                        step={500}
                        className="flex-1"
                      />
                      <span className="w-20 text-sm">{settings.respawnTime}ms</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg">Memory & Injection</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="memoryScanning">Memory Scanning</Label>
                    <Switch
                      id="memoryScanning"
                      checked={settings.memoryScanning}
                      onCheckedChange={(checked) => handleSettingChange('memoryScanning', checked)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="processName">Process Name</Label>
                    <Input
                      id="processName"
                      value={settings.processName}
                      onChange={(e) => handleSettingChange('processName', e.target.value)}
                      placeholder="mobile2bglobal.exe"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="windowTitle">Window Title</Label>
                    <Input
                      id="windowTitle"
                      value={settings.windowTitle}
                      onChange={(e) => handleSettingChange('windowTitle', e.target.value)}
                      placeholder="Mobile2BGlobal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="injectionMethod">Injection Method</Label>
                    <Select
                      value={settings.injectionMethod}
                      onValueChange={(value) => handleSettingChange('injectionMethod', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dll">DLL Injection</SelectItem>
                        <SelectItem value="memory">Memory Patching</SelectItem>
                        <SelectItem value="external">External Process</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="logs" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg">Bot Logs</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  ref={logRef}
                  className="h-96 overflow-y-auto bg-black rounded-lg p-4 font-mono text-sm space-y-1"
                >
                  {logMessages.length === 0 ? (
                    <p className="text-gray-500">No logs available. Start the bot to see activity.</p>
                  ) : (
                    logMessages.map((log, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <span className="text-gray-500 text-xs w-20 flex-shrink-0">
                          {log.timestamp}
                        </span>
                        <span className={`${getLogColor(log.type)} flex-1`}>
                          {log.message}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FarmBotDashboard;