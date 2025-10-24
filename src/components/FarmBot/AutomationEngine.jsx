import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Play, 
  Pause, 
  Square, 
  Target, 
  MapPin, 
  Zap, 
  Shield, 
  Settings,
  RotateCcw,
  ArrowRight,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';

const AutomationEngine = ({ detectedObjects, patterns, onActionExecuted }) => {
  const [automationState, setAutomationState] = useState('idle'); // idle, running, paused, error
  const [currentTarget, setCurrentTarget] = useState(null);
  const [actionQueue, setActionQueue] = useState([]);
  const [automationConfig, setAutomationConfig] = useState({
    // Movement Settings
    movementSpeed: 100, // ms delay between movements
    pathfindingEnabled: true,
    avoidObstacles: true,
    returnToSpawn: true,
    spawnLocation: { x: 0, y: 0, z: 0 },
    
    // Combat Settings
    autoAttack: true,
    attackRange: 50,
    skillRotation: true,
    skillCooldowns: {
      skill1: 5000,
      skill2: 8000,
      skill3: 12000,
      skill4: 20000
    },
    
    // Health Management
    usePotions: true,
    potionThreshold: 30,
    escapeHealth: 20,
    potionCooldown: 3000,
    
    // Loot Settings
    autoLoot: true,
    lootRange: 30,
    lootDelay: 1000,
    sellJunk: false,
    
    // Safety Settings
    maxConsecutiveActions: 5,
    randomDelay: true,
    humanLikeMovement: true,
    antiDetection: true
  });

  const [botStats, setBotStats] = useState({
    actionsExecuted: 0,
    monstersKilled: 0,
    itemsLooted: 0,
    distanceTraveled: 0,
    errors: 0,
    uptime: 0
  });

  const [recentActions, setRecentActions] = useState([]);
  const actionIntervalRef = useRef(null);
  const statsIntervalRef = useRef(null);

  // Main automation loop
  useEffect(() => {
    if (automationState !== 'running') return;

    actionIntervalRef.current = setInterval(() => {
      executeNextAction();
    }, automationConfig.movementSpeed);

    return () => {
      if (actionIntervalRef.current) {
        clearInterval(actionIntervalRef.current);
      }
    };
  }, [automationState, automationConfig]);

  // Stats update loop
  useEffect(() => {
    statsIntervalRef.current = setInterval(() => {
      setBotStats(prev => ({
        ...prev,
        uptime: prev.uptime + 1
      }));
    }, 1000);

    return () => {
      if (statsIntervalRef.current) {
        clearInterval(statsIntervalRef.current);
      }
    };
  }, []);

  const executeNextAction = () => {
    if (actionQueue.length === 0) {
      // Generate new actions based on detected objects
      generateActions();
      return;
    }

    const action = actionQueue[0];
    setActionQueue(prev => prev.slice(1));
    
    // Execute the action
    executeAction(action);
    
    // Add to recent actions
    setRecentActions(prev => [action, ...prev].slice(0, 20));
    
    // Update stats
    setBotStats(prev => ({
      ...prev,
      actionsExecuted: prev.actionsExecuted + 1
    }));

    onActionExecuted?.(action);
  };

  const generateActions = () => {
    const newActions = [];

    // Find nearest monster to attack
    if (automationConfig.autoAttack && detectedObjects?.monsters) {
      const aliveMonsters = detectedObjects.monsters.filter(m => m.health > 0);
      if (aliveMonsters.length > 0) {
        const nearestMonster = findNearestObject(aliveMonsters, { x: 0, y: 0, z: 0 });
        if (nearestMonster) {
          newActions.push({
            id: Date.now(),
            type: 'move_to_target',
            target: nearestMonster,
            priority: 1,
            timestamp: new Date()
          });
          newActions.push({
            id: Date.now() + 1,
            type: 'attack',
            target: nearestMonster,
            priority: 2,
            timestamp: new Date()
          });
        }
      }
    }

    // Find items to loot
    if (automationConfig.autoLoot && detectedObjects?.items) {
      const lootableItems = detectedObjects.items.filter(item => 
        getDistance(item, { x: 0, y: 0, z: 0 }) <= automationConfig.lootRange
      );
      
      lootableItems.forEach(item => {
        newActions.push({
          id: Date.now() + Math.random(),
          type: 'loot',
          target: item,
          priority: 3,
          timestamp: new Date()
        });
      });
    }

    // Return to spawn if no targets
    if (automationConfig.returnToSpawn && newActions.length === 0) {
      newActions.push({
        id: Date.now(),
        type: 'return_to_spawn',
        target: automationConfig.spawnLocation,
        priority: 4,
        timestamp: new Date()
      });
    }

    // Sort by priority and add to queue
    setActionQueue(prev => [...prev, ...newActions.sort((a, b) => a.priority - b.priority)]);
  };

  const executeAction = (action) => {
    switch (action.type) {
      case 'move_to_target':
        executeMovement(action.target);
        break;
      case 'attack':
        executeAttack(action.target);
        break;
      case 'loot':
        executeLoot(action.target);
        break;
      case 'use_skill':
        executeSkill(action.skillId);
        break;
      case 'use_potion':
        executePotion();
        break;
      case 'return_to_spawn':
        executeReturnToSpawn();
        break;
      default:
        console.log('Unknown action type:', action.type);
    }
  };

  const executeMovement = (target) => {
    const distance = getDistance(target, { x: 0, y: 0, z: 0 });
    if (distance > automationConfig.attackRange) {
      addActionLog(`Moving to ${target.name} (${Math.round(distance)}m away)`, 'info');
    }
  };

  const executeAttack = (target) => {
    addActionLog(`Attacking ${target.name} (${target.health}/${target.maxHealth} HP)`, 'combat');
    setBotStats(prev => ({
      ...prev,
      monstersKilled: prev.monstersKilled + 1
    }));
  };

  const executeLoot = (item) => {
    addActionLog(`Looting ${item.name} (${item.value} gold)`, 'loot');
    setBotStats(prev => ({
      ...prev,
      itemsLooted: prev.itemsLooted + 1
    }));
  };

  const executeSkill = (skillId) => {
    addActionLog(`Using skill ${skillId}`, 'skill');
  };

  const executePotion = () => {
    addActionLog('Using health potion', 'heal');
  };

  const executeReturnToSpawn = () => {
    addActionLog('Returning to spawn location', 'movement');
  };

  const findNearestObject = (objects, position) => {
    if (objects.length === 0) return null;
    
    return objects.reduce((nearest, current) => {
      const nearestDistance = getDistance(nearest, position);
      const currentDistance = getDistance(current, position);
      return currentDistance < nearestDistance ? current : nearest;
    });
  };

  const getDistance = (obj1, obj2) => {
    const dx = obj1.x - obj2.x;
    const dy = obj1.y - obj2.y;
    const dz = obj1.z - obj2.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  };

  const addActionLog = (message, type) => {
    const action = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date()
    };
    setRecentActions(prev => [action, ...prev].slice(0, 20));
  };

  const startAutomation = () => {
    setAutomationState('running');
    addActionLog('Automation engine started', 'system');
  };

  const pauseAutomation = () => {
    setAutomationState('paused');
    addActionLog('Automation engine paused', 'system');
  };

  const stopAutomation = () => {
    setAutomationState('idle');
    setActionQueue([]);
    setCurrentTarget(null);
    addActionLog('Automation engine stopped', 'system');
  };

  const getStateColor = (state) => {
    switch (state) {
      case 'running': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStateIcon = (state) => {
    switch (state) {
      case 'running': return <CheckCircle className="w-4 h-4" />;
      case 'paused': return <Pause className="w-4 h-4" />;
      case 'error': return <XCircle className="w-4 h-4" />;
      default: return <Square className="w-4 h-4" />;
    }
  };

  const getActionTypeColor = (type) => {
    switch (type) {
      case 'combat': return 'text-red-500';
      case 'loot': return 'text-green-500';
      case 'movement': return 'text-blue-500';
      case 'heal': return 'text-pink-500';
      case 'skill': return 'text-purple-500';
      case 'system': return 'text-gray-500';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Settings className="w-5 h-5" />
              <span>Automation Engine</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className={`${getStateColor(automationState)} text-white`}>
                {getStateIcon(automationState)}
                <span className="ml-2 capitalize">{automationState}</span>
              </Badge>
              <div className="flex space-x-2">
                <Button 
                  onClick={startAutomation} 
                  disabled={automationState === 'running'}
                  size="sm"
                >
                  <Play className="w-4 h-4 mr-1" />
                  Start
                </Button>
                <Button 
                  onClick={pauseAutomation} 
                  disabled={automationState !== 'running'}
                  size="sm"
                  variant="outline"
                >
                  <Pause className="w-4 h-4 mr-1" />
                  Pause
                </Button>
                <Button 
                  onClick={stopAutomation} 
                  disabled={automationState === 'idle'}
                  size="sm"
                  variant="destructive"
                >
                  <Square className="w-4 h-4 mr-1" />
                  Stop
                </Button>
              </div>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Movement Speed: {automationConfig.movementSpeed}ms</Label>
              <Slider
                value={[automationConfig.movementSpeed]}
                onValueChange={([value]) => setAutomationConfig(prev => ({ ...prev, movementSpeed: value }))}
                min={50}
                max={1000}
                step={50}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label>Attack Range: {automationConfig.attackRange}m</Label>
              <Slider
                value={[automationConfig.attackRange]}
                onValueChange={([value]) => setAutomationConfig(prev => ({ ...prev, attackRange: value }))}
                min={10}
                max={100}
                step={5}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label>Loot Range: {automationConfig.lootRange}m</Label>
              <Slider
                value={[automationConfig.lootRange]}
                onValueChange={([value]) => setAutomationConfig(prev => ({ ...prev, lootRange: value }))}
                min={10}
                max={100}
                step={5}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label>Potion Threshold: {automationConfig.potionThreshold}%</Label>
              <Slider
                value={[automationConfig.potionThreshold]}
                onValueChange={([value]) => setAutomationConfig(prev => ({ ...prev, potionThreshold: value }))}
                min={10}
                max={90}
                step={5}
                className="w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <h4 className="font-semibold">Combat Settings</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="autoAttack"
                    checked={automationConfig.autoAttack}
                    onCheckedChange={(checked) => setAutomationConfig(prev => ({ ...prev, autoAttack: checked }))}
                  />
                  <Label htmlFor="autoAttack">Auto Attack</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="skillRotation"
                    checked={automationConfig.skillRotation}
                    onCheckedChange={(checked) => setAutomationConfig(prev => ({ ...prev, skillRotation: checked }))}
                  />
                  <Label htmlFor="skillRotation">Skill Rotation</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="usePotions"
                    checked={automationConfig.usePotions}
                    onCheckedChange={(checked) => setAutomationConfig(prev => ({ ...prev, usePotions: checked }))}
                  />
                  <Label htmlFor="usePotions">Use Potions</Label>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Safety Settings</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="randomDelay"
                    checked={automationConfig.randomDelay}
                    onCheckedChange={(checked) => setAutomationConfig(prev => ({ ...prev, randomDelay: checked }))}
                  />
                  <Label htmlFor="randomDelay">Random Delays</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="humanLikeMovement"
                    checked={automationConfig.humanLikeMovement}
                    onCheckedChange={(checked) => setAutomationConfig(prev => ({ ...prev, humanLikeMovement: checked }))}
                  />
                  <Label htmlFor="humanLikeMovement">Human-like Movement</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="antiDetection"
                    checked={automationConfig.antiDetection}
                    onCheckedChange={(checked) => setAutomationConfig(prev => ({ ...prev, antiDetection: checked }))}
                  />
                  <Label htmlFor="antiDetection">Anti-Detection</Label>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Actions Executed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{botStats.actionsExecuted}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Monsters Killed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{botStats.monstersKilled}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Items Looted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{botStats.itemsLooted}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Uptime</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.floor(botStats.uptime / 60)}m</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Action Queue ({actionQueue.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 overflow-y-auto space-y-2">
              {actionQueue.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  No actions in queue
                </div>
              ) : (
                actionQueue.slice(0, 10).map(action => (
                  <div key={action.id} className="flex items-center justify-between p-2 bg-muted rounded">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{action.type}</Badge>
                      <span className="text-sm">{action.target?.name || 'N/A'}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      Priority: {action.priority}
                    </span>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 overflow-y-auto space-y-2">
              {recentActions.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  No recent actions
                </div>
              ) : (
                recentActions.map(action => (
                  <div key={action.id} className="flex items-center justify-between p-2 bg-muted rounded">
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm ${getActionTypeColor(action.type)}`}>
                        {action.message}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {action.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AutomationEngine;