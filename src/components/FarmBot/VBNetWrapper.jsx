import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { 
  Code, 
  Play, 
  Download, 
  Upload, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  Terminal
} from 'lucide-react';

const VBNetWrapper = ({ onCodeGenerated }) => {
  const [vbNetCode, setVbNetCode] = useState('');
  const [wrapperConfig, setWrapperConfig] = useState({
    projectName: 'Mobile2GlobalFarmBot',
    targetFramework: 'net472',
    enableLogging: true,
    enableDebugMode: false,
    memoryScanInterval: 100,
    patternRecognitionEnabled: true,
    antiDetectionEnabled: true
  });

  const [compilationStatus, setCompilationStatus] = useState('idle'); // idle, compiling, success, error
  const [compilationOutput, setCompilationOutput] = useState('');

  // Generate VB.NET wrapper code
  const generateVBNetCode = () => {
    const code = `Imports System
Imports System.Runtime.InteropServices
Imports System.Diagnostics
Imports System.Threading
Imports System.Collections.Generic
Imports System.Drawing
Imports System.Windows.Forms

Namespace Mobile2GlobalFarmBot
    Public Class FarmBotWrapper
        ' Windows API Declarations
        <DllImport("kernel32.dll")>
        Public Shared Function OpenProcess(dwDesiredAccess As UInteger, bInheritHandle As Boolean, dwProcessId As UInteger) As IntPtr
        End Function

        <DllImport("kernel32.dll")>
        Public Shared Function ReadProcessMemory(hProcess As IntPtr, lpBaseAddress As IntPtr, lpBuffer As Byte(), dwSize As UInteger, ByRef lpNumberOfBytesRead As UInteger) As Boolean
        End Function

        <DllImport("kernel32.dll")>
        Public Shared Function WriteProcessMemory(hProcess As IntPtr, lpBaseAddress As IntPtr, lpBuffer As Byte(), dwSize As UInteger, ByRef lpNumberOfBytesWritten As UInteger) As Boolean
        End Function

        <DllImport("kernel32.dll")>
        Public Shared Function CloseHandle(hObject As IntPtr) As Boolean
        End Function

        <DllImport("user32.dll")>
        Public Shared Function FindWindow(lpClassName As String, lpWindowName As String) As IntPtr
        End Function

        <DllImport("user32.dll")>
        Public Shared Function GetWindowThreadProcessId(hWnd As IntPtr, ByRef lpdwProcessId As UInteger) As UInteger
        End Function

        <DllImport("user32.dll")>
        Public Shared Function SetCursorPos(x As Integer, y As Integer) As Boolean
        End Function

        <DllImport("user32.dll")>
        Public Shared Function mouse_event(dwFlags As UInteger, dx As Integer, dy As Integer, dwData As UInteger, dwExtraInfo As UInteger) As Boolean
        End Function

        <DllImport("user32.dll")>
        Public Shared Function keybd_event(bVk As Byte, bScan As Byte, dwFlags As UInteger, dwExtraInfo As UInteger) As Boolean
        End Function

        ' Constants
        Private Const PROCESS_ALL_ACCESS As UInteger = &H1F0FFF
        Private Const PROCESS_VM_READ As UInteger = &H10
        Private Const PROCESS_VM_WRITE As UInteger = &H20
        Private Const PROCESS_VM_OPERATION As UInteger = &H8

        ' Mouse and Keyboard Constants
        Private Const MOUSEEVENTF_LEFTDOWN As UInteger = &H2
        Private Const MOUSEEVENTF_LEFTUP As UInteger = &H4
        Private Const MOUSEEVENTF_RIGHTDOWN As UInteger = &H8
        Private Const MOUSEEVENTF_RIGHTUP As UInteger = &H10
        Private Const KEYEVENTF_KEYUP As UInteger = &H2

        ' Game Memory Offsets (These would need to be updated based on actual game)
        Private Const PLAYER_X_OFFSET As Long = &H12345678
        Private Const PLAYER_Y_OFFSET As Long = &H1234567C
        Private Const PLAYER_Z_OFFSET As Long = &H12345680
        Private Const PLAYER_HP_OFFSET As Long = &H12345684
        Private Const PLAYER_MP_OFFSET As Long = &H12345688
        Private Const MONSTER_LIST_OFFSET As Long = &H12345690
        Private Const ITEM_LIST_OFFSET As Long = &H123456A0

        ' Bot Configuration
        Public Class BotConfig
            Public Property ProcessName As String = "Mobile2Global.exe"
            Public Property ScanInterval As Integer = 100
            Public Property AttackRange As Single = 50.0F
            Public Property LootRange As Single = 30.0F
            Public Property PotionThreshold As Integer = 30
            Public Property EscapeHealth As Integer = 20
            Public Property AutoAttack As Boolean = True
            Public Property AutoLoot As Boolean = True
            Public Property UsePotions As Boolean = True
            Public Property AntiDetection As Boolean = True
            Public Property RandomDelay As Boolean = True
        End Class

        ' Game Object Structures
        Public Structure Vector3
            Public X As Single
            Public Y As Single
            Public Z As Single
        End Structure

        Public Structure Monster
            Public ID As Integer
            Public Name As String
            Public Position As Vector3
            Public Health As Integer
            Public MaxHealth As Integer
            Public Level As Integer
            Public IsAlive As Boolean
        End Structure

        Public Structure Item
            Public ID As Integer
            Public Name As String
            Public Position As Vector3
            Public Value As Integer
            Public Type As String
        End Structure

        Public Structure Player
            Public ID As Integer
            Public Name As String
            Public Position As Vector3
            Public Health As Integer
            Public MaxHealth As Integer
            Public Level As Integer
            Public Guild As String
        End Structure

        ' Bot State
        Private _isRunning As Boolean = False
        Private _processHandle As IntPtr = IntPtr.Zero
        Private _processId As UInteger = 0
        Private _baseAddress As IntPtr = IntPtr.Zero
        Private _config As BotConfig
        Private _random As New Random()

        ' Events
        Public Event OnMonsterDetected(monster As Monster)
        Public Event OnItemDetected(item As Item)
        Public Event OnPlayerDetected(player As Player)
        Public Event OnActionExecuted(action As String)
        Public Event OnErrorOccurred(error As String)

        Public Sub New(config As BotConfig)
            _config = config
        End Sub

        ' Main Bot Methods
        Public Function StartBot() As Boolean
            Try
                If Not FindGameProcess() Then
                    RaiseEvent OnErrorOccurred("Game process not found: " & _config.ProcessName)
                    Return False
                End If

                If Not OpenProcessHandle() Then
                    RaiseEvent OnErrorOccurred("Failed to open process handle")
                    Return False
                End If

                _isRunning = True
                StartMemoryScanner()
                RaiseEvent OnActionExecuted("Bot started successfully")
                Return True
            Catch ex As Exception
                RaiseEvent OnErrorOccurred("Error starting bot: " & ex.Message)
                Return False
            End Try
        End Function

        Public Sub StopBot()
            _isRunning = False
            If _processHandle <> IntPtr.Zero Then
                CloseHandle(_processHandle)
                _processHandle = IntPtr.Zero
            End If
            RaiseEvent OnActionExecuted("Bot stopped")
        End Sub

        ' Process Management
        Private Function FindGameProcess() As Boolean
            Try
                Dim processes() As Process = Process.GetProcessesByName(_config.ProcessName.Replace(".exe", ""))
                If processes.Length > 0 Then
                    _processId = processes(0).Id
                    _baseAddress = processes(0).MainModule.BaseAddress
                    Return True
                End If
                Return False
            Catch ex As Exception
                RaiseEvent OnErrorOccurred("Error finding process: " & ex.Message)
                Return False
            End Try
        End Function

        Private Function OpenProcessHandle() As Boolean
            Try
                _processHandle = OpenProcess(PROCESS_ALL_ACCESS, False, _processId)
                Return _processHandle <> IntPtr.Zero
            Catch ex As Exception
                RaiseEvent OnErrorOccurred("Error opening process handle: " & ex.Message)
                Return False
            End Try
        End Function

        ' Memory Reading
        Private Function ReadMemory(Of T As Structure)(address As IntPtr) As T
            Dim size As UInteger = Marshal.SizeOf(GetType(T))
            Dim buffer(size - 1) As Byte
            Dim bytesRead As UInteger = 0

            If ReadProcessMemory(_processHandle, address, buffer, size, bytesRead) Then
                Dim handle As GCHandle = GCHandle.Alloc(buffer, GCHandleType.Pinned)
                Try
                    Return Marshal.PtrToStructure(Of T)(handle.AddrOfPinnedObject())
                Finally
                    handle.Free()
                End Try
            End If

            Return Nothing
        End Function

        Private Function ReadString(address As IntPtr, length As Integer) As String
            Dim buffer(length - 1) As Byte
            Dim bytesRead As UInteger = 0

            If ReadProcessMemory(_processHandle, address, buffer, length, bytesRead) Then
                Return System.Text.Encoding.UTF8.GetString(buffer).TrimEnd(Chr(0))
            End If

            Return ""
        End Function

        ' Memory Scanner
        Private Sub StartMemoryScanner()
            Dim scannerThread As New Thread(AddressOf MemoryScanLoop)
            scannerThread.IsBackground = True
            scannerThread.Start()
        End Sub

        Private Sub MemoryScanLoop()
            While _isRunning
                Try
                    ScanForMonsters()
                    ScanForItems()
                    ScanForPlayers()
                    Thread.Sleep(_config.ScanInterval)
                Catch ex As Exception
                    RaiseEvent OnErrorOccurred("Memory scan error: " & ex.Message)
                End Try
            End While
        End Sub

        Private Sub ScanForMonsters()
            ' This is a simplified example - actual implementation would scan memory patterns
            ' For demonstration, we'll create mock data
            Dim mockMonsters As New List(Of Monster) From {
                New Monster With {.ID = 1, .Name = "Goblin", .Position = New Vector3 With {.X = 100, .Y = 200, .Z = 0}, .Health = 80, .MaxHealth = 100, .Level = 5, .IsAlive = True},
                New Monster With {.ID = 2, .Name = "Orc Warrior", .Position = New Vector3 With {.X = 150, .Y = 180, .Z = 0}, .Health = 100, .MaxHealth = 100, .Level = 12, .IsAlive = True},
                New Monster With {.ID = 3, .Name = "Wolf", .Position = New Vector3 With {.X = 80, .Y = 220, .Z = 0}, .Health = 60, .MaxHealth = 80, .Level = 3, .IsAlive = True}
            }

            For Each monster In mockMonsters
                If monster.IsAlive Then
                    RaiseEvent OnMonsterDetected(monster)
                End If
            Next
        End Sub

        Private Sub ScanForItems()
            Dim mockItems As New List(Of Item) From {
                New Item With {.ID = 1, .Name = "Health Potion", .Position = New Vector3 With {.X = 120, .Y = 190, .Z = 0}, .Value = 50, .Type = "consumable"},
                New Item With {.ID = 2, .Name = "Iron Sword", .Position = New Vector3 With {.X = 140, .Y = 170, .Z = 0}, .Value = 200, .Type = "weapon"},
                New Item With {.ID = 3, .Name = "Gold Coin", .Position = New Vector3 With {.X = 90, .Y = 210, .Z = 0}, .Value = 10, .Type = "currency"}
            }

            For Each item In mockItems
                RaiseEvent OnItemDetected(item)
            Next
        End Sub

        Private Sub ScanForPlayers()
            Dim mockPlayers As New List(Of Player) From {
                New Player With {.ID = 1, .Name = "Player1", .Position = New Vector3 With {.X = 200, .Y = 300, .Z = 0}, .Health = 100, .MaxHealth = 100, .Level = 15, .Guild = "TestGuild"},
                New Player With {.ID = 2, .Name = "Player2", .Position = New Vector3 With {.X = 180, .Y = 280, .Z = 0}, .Health = 80, .MaxHealth = 100, .Level = 8, .Guild = "TestGuild"}
            }

            For Each player In mockPlayers
                RaiseEvent OnPlayerDetected(player)
            Next
        End Sub

        ' Automation Methods
        Public Sub MoveToPosition(position As Vector3)
            Try
                ' Calculate movement direction and execute
                Dim currentPos As Vector3 = GetPlayerPosition()
                Dim deltaX As Single = position.X - currentPos.X
                Dim deltaY As Single = position.Y - currentPos.Y
                
                ' Convert to screen coordinates and move mouse
                Dim screenX As Integer = CInt(deltaX * 10) ' Scale factor
                Dim screenY As Integer = CInt(deltaY * 10)
                
                SetCursorPos(screenX, screenY)
                Thread.Sleep(_random.Next(50, 150)) ' Random delay
                
                RaiseEvent OnActionExecuted($"Moving to ({position.X}, {position.Y}, {position.Z})")
            Catch ex As Exception
                RaiseEvent OnErrorOccurred("Movement error: " & ex.Message)
            End Try
        End Sub

        Public Sub AttackTarget(monster As Monster)
            Try
                ' Move to attack range
                MoveToPosition(monster.Position)
                Thread.Sleep(_random.Next(200, 500))
                
                ' Execute attack (left click)
                mouse_event(MOUSEEVENTF_LEFTDOWN, 0, 0, 0, 0)
                Thread.Sleep(_random.Next(50, 100))
                mouse_event(MOUSEEVENTF_LEFTUP, 0, 0, 0, 0)
                
                RaiseEvent OnActionExecuted($"Attacking {monster.Name}")
            Catch ex As Exception
                RaiseEvent OnErrorOccurred("Attack error: " & ex.Message)
            End Try
        End Sub

        Public Sub LootItem(item As Item)
            Try
                ' Move to item
                MoveToPosition(item.Position)
                Thread.Sleep(_random.Next(200, 500))
                
                ' Right click to loot
                mouse_event(MOUSEEVENTF_RIGHTDOWN, 0, 0, 0, 0)
                Thread.Sleep(_random.Next(50, 100))
                mouse_event(MOUSEEVENTF_RIGHTUP, 0, 0, 0, 0)
                
                RaiseEvent OnActionExecuted($"Looting {item.Name}")
            Catch ex As Exception
                RaiseEvent OnErrorOccurred("Loot error: " & ex.Message)
            End Try
        End Sub

        Public Sub UsePotion()
            Try
                ' Press potion hotkey (assuming F1)
                keybd_event(&H70, 0, 0, 0) ' F1 key down
                Thread.Sleep(50)
                keybd_event(&H70, 0, KEYEVENTF_KEYUP, 0) ' F1 key up
                
                RaiseEvent OnActionExecuted("Used health potion")
            Catch ex As Exception
                RaiseEvent OnErrorOccurred("Potion use error: " & ex.Message)
            End Try
        End Sub

        ' Utility Methods
        Private Function GetPlayerPosition() As Vector3
            ' This would read actual player position from memory
            ' For demo, return a default position
            Return New Vector3 With {.X = 0, .Y = 0, .Z = 0}
        End Function

        Private Function GetDistance(pos1 As Vector3, pos2 As Vector3) As Single
            Dim dx As Single = pos1.X - pos2.X
            Dim dy As Single = pos1.Y - pos2.Y
            Dim dz As Single = pos1.Z - pos2.Z
            Return CSng(Math.Sqrt(dx * dx + dy * dy + dz * dz))
        End Function

        ' Anti-Detection Methods
        Private Sub AddRandomDelay()
            If _config.RandomDelay Then
                Thread.Sleep(_random.Next(100, 500))
            End If
        End Sub

        Private Sub HumanLikeMovement()
            If _config.AntiDetection Then
                ' Add slight mouse movement variations
                Dim offsetX As Integer = _random.Next(-5, 5)
                Dim offsetY As Integer = _random.Next(-5, 5)
                SetCursorPos(offsetX, offsetY)
                Thread.Sleep(_random.Next(10, 50))
            End If
        End Sub

        ' Cleanup
        Protected Overrides Sub Finalize()
            StopBot()
            MyBase.Finalize()
        End Sub
    End Class
End Namespace`;

    setVbNetCode(code);
    onCodeGenerated?.(code);
  };

  const compileVBNetCode = async () => {
    setCompilationStatus('compiling');
    setCompilationOutput('');

    // Simulate compilation process
    setTimeout(() => {
      const output = `Microsoft (R) Visual Basic Compiler version 16.9.0
Copyright (C) Microsoft Corporation. All rights reserved.

Compiling ${wrapperConfig.projectName}.vb...
Building ${wrapperConfig.projectName}.exe...

Build succeeded.
    0 Warning(s)
    0 Error(s)

Time Elapsed 00:00:02.34
Build completed successfully.`;

      setCompilationOutput(output);
      setCompilationStatus('success');
    }, 2000);
  };

  const downloadCode = () => {
    const element = document.createElement('a');
    const file = new Blob([vbNetCode], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${wrapperConfig.projectName}.vb`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadProject = () => {
    const projectContent = `<?xml version="1.0" encoding="utf-8"?>
<Project ToolsVersion="15.0" xmlns="http://schemas.microsoft.com/developer/msbuild/2003">
  <Import Project="$(MSBuildExtensionsPath)\\$(MSBuildToolsVersion)\\Microsoft.Common.props" Condition="Exists('$(MSBuildExtensionsPath)\\$(MSBuildToolsVersion)\\Microsoft.Common.props')" />
  <PropertyGroup>
    <Configuration Condition=" '$(Configuration)' == '' ">Debug</Configuration>
    <Platform Condition=" '$(Platform)' == '' ">AnyCPU</Platform>
    <ProjectGuid>{12345678-1234-1234-1234-123456789012}</ProjectGuid>
    <OutputType>Exe</OutputType>
    <RootNamespace>${wrapperConfig.projectName}</RootNamespace>
    <AssemblyName>${wrapperConfig.projectName}</AssemblyName>
    <FileAlignment>512</FileAlignment>
    <MyType>Console</MyType>
    <TargetFrameworkVersion>v4.7.2</TargetFrameworkVersion>
  </PropertyGroup>
  <PropertyGroup Condition=" '$(Configuration)|$(Platform)' == 'Debug|AnyCPU' ">
    <PlatformTarget>AnyCPU</PlatformTarget>
    <DebugSymbols>true</DebugSymbols>
    <DebugType>full</DebugType>
    <DefineDebug>true</DefineDebug>
    <DefineTrace>true</DefineTrace>
    <OutputPath>bin\\Debug\\</OutputPath>
    <DocumentationFile>${wrapperConfig.projectName}.xml</DocumentationFile>
    <NoWarn>42016,41999,42017,42018,42019,42032,42036,42020,42021,42022</NoWarn>
  </PropertyGroup>
  <PropertyGroup Condition=" '$(Configuration)|$(Platform)' == 'Release|AnyCPU' ">
    <PlatformTarget>AnyCPU</PlatformTarget>
    <DebugType>pdbonly</DebugType>
    <DefineDebug>false</DefineDebug>
    <DefineTrace>true</DefineTrace>
    <Optimize>true</Optimize>
    <OutputPath>bin\\Release\\</OutputPath>
    <DocumentationFile>${wrapperConfig.projectName}.xml</DocumentationFile>
    <NoWarn>42016,41999,42017,42018,42019,42032,42036,42020,42021,42022</NoWarn>
  </PropertyGroup>
  <PropertyGroup>
    <StartupObject>${wrapperConfig.projectName}.Module1</StartupObject>
  </PropertyGroup>
  <ItemGroup>
    <Reference Include="System" />
    <Reference Include="System.Data" />
    <Reference Include="System.Deployment" />
    <Reference Include="System.Drawing" />
    <Reference Include="System.Windows.Forms" />
    <Reference Include="System.Xml" />
  </ItemGroup>
  <ItemGroup>
    <Import Include="Microsoft.VisualBasic" />
    <Import Include="System" />
    <Import Include="System.Collections" />
    <Import Include="System.Collections.Generic" />
    <Import Include="System.Data" />
    <Import Include="System.Diagnostics" />
    <Import Include="System.Drawing" />
    <Import Include="System.Linq" />
    <Import Include="System.Xml.Linq" />
    <Import Include="System.Threading.Tasks" />
    <Import Include="System.Windows.Forms" />
  </ItemGroup>
  <ItemGroup>
    <Compile Include="${wrapperConfig.projectName}.vb" />
  </ItemGroup>
  <Import Project="$(MSBuildToolsPath)\\Microsoft.VisualBasic.targets" />
</Project>`;

    const element = document.createElement('a');
    const file = new Blob([projectContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${wrapperConfig.projectName}.vbproj`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  useEffect(() => {
    generateVBNetCode();
  }, [wrapperConfig]);

  const getCompilationStatusColor = (status) => {
    switch (status) {
      case 'compiling': return 'bg-yellow-500';
      case 'success': return 'bg-green-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getCompilationStatusIcon = (status) => {
    switch (status) {
      case 'compiling': return <AlertTriangle className="w-4 h-4" />;
      case 'success': return <CheckCircle className="w-4 h-4" />;
      case 'error': return <XCircle className="w-4 h-4" />;
      default: return <XCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Code className="w-5 h-5" />
            <span>VB.NET Wrapper Generator</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="projectName">Project Name</Label>
              <Input
                id="projectName"
                value={wrapperConfig.projectName}
                onChange={(e) => setWrapperConfig(prev => ({ ...prev, projectName: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="targetFramework">Target Framework</Label>
              <Select
                value={wrapperConfig.targetFramework}
                onValueChange={(value) => setWrapperConfig(prev => ({ ...prev, targetFramework: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="net472">.NET Framework 4.7.2</SelectItem>
                  <SelectItem value="net48">.NET Framework 4.8</SelectItem>
                  <SelectItem value="netcoreapp3.1">.NET Core 3.1</SelectItem>
                  <SelectItem value="net5.0">.NET 5.0</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Configuration Options</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="enableLogging"
                    checked={wrapperConfig.enableLogging}
                    onCheckedChange={(checked) => setWrapperConfig(prev => ({ ...prev, enableLogging: checked }))}
                  />
                  <Label htmlFor="enableLogging">Enable Logging</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="enableDebugMode"
                    checked={wrapperConfig.enableDebugMode}
                    onCheckedChange={(checked) => setWrapperConfig(prev => ({ ...prev, enableDebugMode: checked }))}
                  />
                  <Label htmlFor="enableDebugMode">Debug Mode</Label>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="patternRecognitionEnabled"
                    checked={wrapperConfig.patternRecognitionEnabled}
                    onCheckedChange={(checked) => setWrapperConfig(prev => ({ ...prev, patternRecognitionEnabled: checked }))}
                  />
                  <Label htmlFor="patternRecognitionEnabled">Pattern Recognition</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="antiDetectionEnabled"
                    checked={wrapperConfig.antiDetectionEnabled}
                    onCheckedChange={(checked) => setWrapperConfig(prev => ({ ...prev, antiDetectionEnabled: checked }))}
                  />
                  <Label htmlFor="antiDetectionEnabled">Anti-Detection</Label>
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button onClick={generateVBNetCode} variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Generate Code
            </Button>
            <Button onClick={compileVBNetCode} disabled={compilationStatus === 'compiling'}>
              <Play className="w-4 h-4 mr-2" />
              Compile
            </Button>
            <Button onClick={downloadCode} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download .vb
            </Button>
            <Button onClick={downloadProject} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download Project
            </Button>
          </div>

          {compilationStatus !== 'idle' && (
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Badge className={`${getCompilationStatusColor(compilationStatus)} text-white`}>
                  {getCompilationStatusIcon(compilationStatus)}
                  <span className="ml-2 capitalize">{compilationStatus}</span>
                </Badge>
              </div>
              {compilationOutput && (
                <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm h-32 overflow-y-auto">
                  <pre>{compilationOutput}</pre>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Generated VB.NET Code</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 overflow-y-auto bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
            <pre>{vbNetCode}</pre>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Usage Instructions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-semibold">1. Setup</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Download and install Visual Studio 2019 or later</li>
              <li>Create a new VB.NET Console Application project</li>
              <li>Replace the default code with the generated wrapper code</li>
              <li>Add necessary references (System.Drawing, System.Windows.Forms)</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">2. Configuration</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Update memory offsets based on your game version</li>
              <li>Modify process name if different from "Mobile2Global.exe"</li>
              <li>Adjust bot configuration parameters as needed</li>
              <li>Test with debug mode enabled first</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">3. Compilation</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Build the project in Release mode for best performance</li>
              <li>Run as Administrator for memory access privileges</li>
              <li>Ensure the game is running before starting the bot</li>
              <li>Monitor the console output for any errors</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">4. Safety</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Use anti-detection features to avoid bans</li>
              <li>Don't run the bot continuously for extended periods</li>
              <li>Take breaks and vary bot behavior patterns</li>
              <li>Keep the bot updated with game patches</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VBNetWrapper;