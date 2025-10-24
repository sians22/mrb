import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { 
  Eye, 
  Target, 
  Zap, 
  Shield, 
  Search,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';

const PatternRecognition = ({ detectedObjects, onPatternsDetected }) => {
  const [patterns, setPatterns] = useState({
    monsterPatterns: [
      { id: 1, name: 'Goblin Pattern', pattern: '0x48 0x65 0x6C 0x6C 0x6F', confidence: 95, enabled: true },
      { id: 2, name: 'Orc Pattern', pattern: '0x4F 0x72 0x63 0x20 0x57', confidence: 92, enabled: true },
      { id: 3, name: 'Wolf Pattern', pattern: '0x57 0x6F 0x6C 0x66 0x20', confidence: 88, enabled: true }
    ],
    itemPatterns: [
      { id: 1, name: 'Health Potion', pattern: '0x48 0x50 0x20 0x50 0x6F', confidence: 98, enabled: true },
      { id: 2, name: 'Weapon Pattern', pattern: '0x57 0x65 0x61 0x70 0x6F', confidence: 94, enabled: true },
      { id: 3, name: 'Gold Coin', pattern: '0x47 0x6F 0x6C 0x64 0x20', confidence: 96, enabled: true }
    ],
    playerPatterns: [
      { id: 1, name: 'Player Name', pattern: '0x50 0x6C 0x61 0x79 0x65', confidence: 90, enabled: true },
      { id: 2, name: 'Guild Tag', pattern: '0x47 0x75 0x69 0x6C 0x64', confidence: 85, enabled: true }
    ]
  });

  const [recognitionSettings, setRecognitionSettings] = useState({
    enableMonsterDetection: true,
    enableItemDetection: true,
    enablePlayerDetection: true,
    confidenceThreshold: 80,
    scanRadius: 200,
    updateInterval: 500
  });

  const [detectionStats, setDetectionStats] = useState({
    totalPatterns: 0,
    activePatterns: 0,
    detectionsPerSecond: 0,
    accuracy: 0,
    falsePositives: 0
  });

  const [recentDetections, setRecentDetections] = useState([]);

  // Simulate pattern recognition
  useEffect(() => {
    if (!detectedObjects) return;

    const interval = setInterval(() => {
      const newDetections = [];
      
      // Simulate monster pattern detection
      if (recognitionSettings.enableMonsterDetection) {
        detectedObjects.monsters?.forEach(monster => {
          const pattern = patterns.monsterPatterns.find(p => 
            p.enabled && monster.name.toLowerCase().includes(p.name.toLowerCase().split(' ')[0])
          );
          
          if (pattern && pattern.confidence >= recognitionSettings.confidenceThreshold) {
            newDetections.push({
              id: Date.now() + Math.random(),
              type: 'monster',
              name: monster.name,
              pattern: pattern.name,
              confidence: pattern.confidence,
              position: { x: monster.x, y: monster.y, z: monster.z },
              timestamp: new Date()
            });
          }
        });
      }

      // Simulate item pattern detection
      if (recognitionSettings.enableItemDetection) {
        detectedObjects.items?.forEach(item => {
          const pattern = patterns.itemPatterns.find(p => 
            p.enabled && item.name.toLowerCase().includes(p.name.toLowerCase().split(' ')[0])
          );
          
          if (pattern && pattern.confidence >= recognitionSettings.confidenceThreshold) {
            newDetections.push({
              id: Date.now() + Math.random(),
              type: 'item',
              name: item.name,
              pattern: pattern.name,
              confidence: pattern.confidence,
              position: { x: item.x, y: item.y, z: item.z },
              timestamp: new Date()
            });
          }
        });
      }

      // Simulate player pattern detection
      if (recognitionSettings.enablePlayerDetection) {
        detectedObjects.players?.forEach(player => {
          const pattern = patterns.playerPatterns.find(p => 
            p.enabled && player.name.toLowerCase().includes(p.name.toLowerCase().split(' ')[0])
          );
          
          if (pattern && pattern.confidence >= recognitionSettings.confidenceThreshold) {
            newDetections.push({
              id: Date.now() + Math.random(),
              type: 'player',
              name: player.name,
              pattern: pattern.name,
              confidence: pattern.confidence,
              position: { x: player.x, y: player.y, z: player.z },
              timestamp: new Date()
            });
          }
        });
      }

      if (newDetections.length > 0) {
        setRecentDetections(prev => [...newDetections, ...prev].slice(0, 50));
        onPatternsDetected?.(newDetections);
      }
    }, recognitionSettings.updateInterval);

    return () => clearInterval(interval);
  }, [detectedObjects, patterns, recognitionSettings, onPatternsDetected]);

  // Update detection stats
  useEffect(() => {
    const totalPatterns = patterns.monsterPatterns.length + patterns.itemPatterns.length + patterns.playerPatterns.length;
    const activePatterns = patterns.monsterPatterns.filter(p => p.enabled).length + 
                          patterns.itemPatterns.filter(p => p.enabled).length + 
                          patterns.playerPatterns.filter(p => p.enabled).length;
    
    setDetectionStats(prev => ({
      ...prev,
      totalPatterns,
      activePatterns,
      detectionsPerSecond: recentDetections.length,
      accuracy: activePatterns > 0 ? Math.round((activePatterns / totalPatterns) * 100) : 0
    }));
  }, [patterns, recentDetections]);

  const togglePattern = (type, id) => {
    setPatterns(prev => ({
      ...prev,
      [type]: prev[type].map(pattern => 
        pattern.id === id ? { ...pattern, enabled: !pattern.enabled } : pattern
      )
    }));
  };

  const updatePatternConfidence = (type, id, confidence) => {
    setPatterns(prev => ({
      ...prev,
      [type]: prev[type].map(pattern => 
        pattern.id === id ? { ...pattern, confidence } : pattern
      )
    }));
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'bg-green-500';
    if (confidence >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getConfidenceIcon = (confidence) => {
    if (confidence >= 90) return <CheckCircle className="w-3 h-3" />;
    if (confidence >= 70) return <AlertTriangle className="w-3 h-3" />;
    return <XCircle className="w-3 h-3" />;
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="w-5 h-5" />
            <span>Pattern Recognition Engine</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Confidence Threshold: {recognitionSettings.confidenceThreshold}%</Label>
              <Slider
                value={[recognitionSettings.confidenceThreshold]}
                onValueChange={([value]) => setRecognitionSettings(prev => ({ ...prev, confidenceThreshold: value }))}
                min={50}
                max={100}
                step={5}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label>Scan Radius: {recognitionSettings.scanRadius}m</Label>
              <Slider
                value={[recognitionSettings.scanRadius]}
                onValueChange={([value]) => setRecognitionSettings(prev => ({ ...prev, scanRadius: value }))}
                min={50}
                max={500}
                step={25}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label>Update Interval: {recognitionSettings.updateInterval}ms</Label>
              <Slider
                value={[recognitionSettings.updateInterval]}
                onValueChange={([value]) => setRecognitionSettings(prev => ({ ...prev, updateInterval: value }))}
                min={100}
                max={2000}
                step={100}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Switch
                  id="enableMonsterDetection"
                  checked={recognitionSettings.enableMonsterDetection}
                  onCheckedChange={(checked) => setRecognitionSettings(prev => ({ ...prev, enableMonsterDetection: checked }))}
                />
                <Label htmlFor="enableMonsterDetection">Monsters</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="enableItemDetection"
                  checked={recognitionSettings.enableItemDetection}
                  onCheckedChange={(checked) => setRecognitionSettings(prev => ({ ...prev, enableItemDetection: checked }))}
                />
                <Label htmlFor="enableItemDetection">Items</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="enablePlayerDetection"
                  checked={recognitionSettings.enablePlayerDetection}
                  onCheckedChange={(checked) => setRecognitionSettings(prev => ({ ...prev, enablePlayerDetection: checked }))}
                />
                <Label htmlFor="enablePlayerDetection">Players</Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Total Patterns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{detectionStats.totalPatterns}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Active Patterns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{detectionStats.activePatterns}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Detections/sec</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{detectionStats.detectionsPerSecond}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{detectionStats.accuracy}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>Monster Patterns</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {patterns.monsterPatterns.map(pattern => (
                <div key={pattern.id} className="flex items-center justify-between p-2 bg-muted rounded">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={pattern.enabled}
                      onCheckedChange={() => togglePattern('monsterPatterns', pattern.id)}
                    />
                    <span className="font-medium">{pattern.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getConfidenceColor(pattern.confidence)} text-white`}>
                      {getConfidenceIcon(pattern.confidence)}
                      <span className="ml-1">{pattern.confidence}%</span>
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span>Item Patterns</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {patterns.itemPatterns.map(pattern => (
                <div key={pattern.id} className="flex items-center justify-between p-2 bg-muted rounded">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={pattern.enabled}
                      onCheckedChange={() => togglePattern('itemPatterns', pattern.id)}
                    />
                    <span className="font-medium">{pattern.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getConfidenceColor(pattern.confidence)} text-white`}>
                      {getConfidenceIcon(pattern.confidence)}
                      <span className="ml-1">{pattern.confidence}%</span>
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Player Patterns</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {patterns.playerPatterns.map(pattern => (
                <div key={pattern.id} className="flex items-center justify-between p-2 bg-muted rounded">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={pattern.enabled}
                      onCheckedChange={() => togglePattern('playerPatterns', pattern.id)}
                    />
                    <span className="font-medium">{pattern.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getConfidenceColor(pattern.confidence)} text-white`}>
                      {getConfidenceIcon(pattern.confidence)}
                      <span className="ml-1">{pattern.confidence}%</span>
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Detections</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 overflow-y-auto space-y-2">
            {recentDetections.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                No detections yet. Start the memory scanner to begin pattern recognition.
              </div>
            ) : (
              recentDetections.map(detection => (
                <div key={detection.id} className="flex items-center justify-between p-2 bg-muted rounded">
                  <div className="flex items-center space-x-2">
                    <Badge variant={detection.type === 'monster' ? 'destructive' : detection.type === 'item' ? 'default' : 'secondary'}>
                      {detection.type}
                    </Badge>
                    <span className="font-medium">{detection.name}</span>
                    <span className="text-sm text-muted-foreground">({detection.pattern})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getConfidenceColor(detection.confidence)} text-white`}>
                      {detection.confidence}%
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {detection.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatternRecognition;