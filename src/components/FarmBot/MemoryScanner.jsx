import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
  Cpu, 
  Memory, 
  Target, 
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react';

const MemoryScanner = ({ onObjectsDetected, onProcessFound }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [processInfo, setProcessInfo] = useState(null);
  const [scanResults, setScanResults] = useState({
    monsters: [],
    items: [],
    players: [],
    npcs: []
  });
  const [scanSettings, setScanSettings] = useState({
    processName: 'Mobile2Global.exe',
    scanInterval: 1000,
    enablePatternRecognition: true,
    enableObjectDetection: true,
    memoryRange: '0x400000-0x7FFFFFFF'
  });

  const scanIntervalRef = useRef(null);

  // Simulate memory scanning process
  const startMemoryScan = async () => {
    setIsScanning(true);
    setScanProgress(0);

    // Simulate finding game process
    await new Promise(resolve => setTimeout(resolve, 1000));
    const mockProcess = {
      pid: Math.floor(Math.random() * 10000) + 1000,
      name: 'Mobile2Global.exe',
      baseAddress: '0x400000',
      memorySize: '0x3FFFFFFF',
      architecture: 'x64'
    };
    setProcessInfo(mockProcess);
    onProcessFound?.(mockProcess);

    // Simulate scanning progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setScanProgress(i);
    }

    // Simulate finding game objects
    const mockObjects = {
      monsters: [
        { id: 1, name: 'Goblin', level: 5, x: 100, y: 200, z: 0, health: 80, maxHealth: 100 },
        { id: 2, name: 'Orc Warrior', level: 12, x: 150, y: 180, z: 0, health: 100, maxHealth: 100 },
        { id: 3, name: 'Wolf', level: 3, x: 80, y: 220, z: 0, health: 60, maxHealth: 80 }
      ],
      items: [
        { id: 1, name: 'Health Potion', type: 'consumable', x: 120, y: 190, z: 0, value: 50 },
        { id: 2, name: 'Iron Sword', type: 'weapon', x: 140, y: 170, z: 0, value: 200 },
        { id: 3, name: 'Gold Coin', type: 'currency', x: 90, y: 210, z: 0, value: 10 }
      ],
      players: [
        { id: 1, name: 'Player1', level: 15, x: 200, y: 300, z: 0, guild: 'TestGuild' },
        { id: 2, name: 'Player2', level: 8, x: 180, y: 280, z: 0, guild: 'TestGuild' }
      ],
      npcs: [
        { id: 1, name: 'Merchant', type: 'shop', x: 300, y: 400, z: 0 },
        { id: 2, name: 'Guard', type: 'guard', x: 250, y: 350, z: 0 }
      ]
    };

    setScanResults(mockObjects);
    onObjectsDetected?.(mockObjects);
    setIsScanning(false);
  };

  const stopMemoryScan = () => {
    setIsScanning(false);
    setScanProgress(0);
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
  };

  const startContinuousScan = () => {
    if (scanIntervalRef.current) return;
    
    scanIntervalRef.current = setInterval(() => {
      // Simulate continuous object detection
      const newObjects = {
        monsters: scanResults.monsters.map(monster => ({
          ...monster,
          x: monster.x + (Math.random() - 0.5) * 10,
          y: monster.y + (Math.random() - 0.5) * 10,
          health: Math.max(0, monster.health + (Math.random() - 0.5) * 20)
        })),
        items: scanResults.items,
        players: scanResults.players.map(player => ({
          ...player,
          x: player.x + (Math.random() - 0.5) * 5,
          y: player.y + (Math.random() - 0.5) * 5
        })),
        npcs: scanResults.npcs
      };
      
      setScanResults(newObjects);
      onObjectsDetected?.(newObjects);
    }, scanSettings.scanInterval);
  };

  useEffect(() => {
    return () => {
      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current);
      }
    };
  }, []);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Cpu className="w-5 h-5" />
            <span>Memory Scanner</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="processName">Process Name</Label>
              <Input
                id="processName"
                value={scanSettings.processName}
                onChange={(e) => setScanSettings(prev => ({ ...prev, processName: e.target.value }))}
                placeholder="Mobile2Global.exe"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="scanInterval">Scan Interval (ms)</Label>
              <Input
                id="scanInterval"
                type="number"
                value={scanSettings.scanInterval}
                onChange={(e) => setScanSettings(prev => ({ ...prev, scanInterval: parseInt(e.target.value) }))}
              />
            </div>
          </div>

          <div className="flex space-x-2">
            <Button 
              onClick={startMemoryScan} 
              disabled={isScanning}
              className="flex-1"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Start Scan
                </>
              )}
            </Button>
            <Button 
              onClick={stopMemoryScan} 
              disabled={!isScanning}
              variant="outline"
            >
              Stop
            </Button>
            <Button 
              onClick={startContinuousScan} 
              disabled={!processInfo || isScanning}
              variant="secondary"
            >
              Continuous
            </Button>
          </div>

          {isScanning && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Scanning Memory...</span>
                <span>{scanProgress}%</span>
              </div>
              <Progress value={scanProgress} className="w-full" />
            </div>
          )}
        </CardContent>
      </Card>

      {processInfo && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Memory className="w-5 h-5" />
              <span>Process Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <Label className="text-sm text-muted-foreground">Process ID</Label>
                <p className="font-mono text-lg">{processInfo.pid}</p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Base Address</Label>
                <p className="font-mono text-lg">{processInfo.baseAddress}</p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Architecture</Label>
                <p className="font-mono text-lg">{processInfo.architecture}</p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Status</Label>
                <Badge className="bg-green-500">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Connected
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>Monsters</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scanResults.monsters.length}</div>
            <div className="text-sm text-muted-foreground">
              {scanResults.monsters.filter(m => m.health > 0).length} alive
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>Items</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scanResults.items.length}</div>
            <div className="text-sm text-muted-foreground">
              {scanResults.items.filter(i => i.type === 'weapon').length} weapons
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>Players</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scanResults.players.length}</div>
            <div className="text-sm text-muted-foreground">
              {scanResults.players.filter(p => p.guild).length} in guilds
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>NPCs</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scanResults.npcs.length}</div>
            <div className="text-sm text-muted-foreground">
              {scanResults.npcs.filter(n => n.type === 'shop').length} shops
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detected Objects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Monsters</h4>
              <div className="space-y-2">
                {scanResults.monsters.map(monster => (
                  <div key={monster.id} className="flex items-center justify-between p-2 bg-muted rounded">
                    <div>
                      <span className="font-medium">{monster.name}</span>
                      <span className="text-sm text-muted-foreground ml-2">Lv.{monster.level}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={monster.health > 50 ? 'default' : 'destructive'}>
                        {monster.health}/{monster.maxHealth} HP
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        ({monster.x}, {monster.y})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Items</h4>
              <div className="space-y-2">
                {scanResults.items.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-2 bg-muted rounded">
                    <div>
                      <span className="font-medium">{item.name}</span>
                      <span className="text-sm text-muted-foreground ml-2 capitalize">{item.type}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        {item.value} gold
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        ({item.x}, {item.y})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MemoryScanner;