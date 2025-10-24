Imports System
Imports System.Diagnostics
Imports System.Runtime.InteropServices
Imports System.Collections.Generic
Imports System.Drawing

Public Class GameMemoryReader
    Private gameProcess As Process
    Private gameHandle As IntPtr
    Private baseAddress As IntPtr
    Private isConnected As Boolean = False
    
    ' Memory offsets for Unreal Engine 4.27 (these would need to be updated based on actual game analysis)
    Private Const PLAYER_HP_OFFSET As Long = &H12345678
    Private Const PLAYER_MP_OFFSET As Long = &H1234567C
    Private Const PLAYER_X_OFFSET As Long = &H12345680
    Private Const PLAYER_Y_OFFSET As Long = &H12345684
    Private Const PLAYER_Z_OFFSET As Long = &H12345688
    Private Const PLAYER_LEVEL_OFFSET As Long = &H1234568C
    Private Const PLAYER_EXP_OFFSET As Long = &H12345690
    Private Const PLAYER_GOLD_OFFSET As Long = &H12345694
    Private Const INVENTORY_BASE_OFFSET As Long = &H12345698
    Private Const MONSTER_LIST_OFFSET As Long = &H1234569C
    Private Const ITEM_LIST_OFFSET As Long = &H123456A0
    
    ' Windows API declarations
    <DllImport("kernel32.dll")>
    Private Shared Function OpenProcess(dwDesiredAccess As UInteger, bInheritHandle As Boolean, dwProcessId As Integer) As IntPtr
    End Function
    
    <DllImport("kernel32.dll")>
    Private Shared Function ReadProcessMemory(hProcess As IntPtr, lpBaseAddress As IntPtr, lpBuffer As IntPtr, dwSize As UInteger, ByRef lpNumberOfBytesRead As UInteger) As Boolean
    End Function
    
    <DllImport("kernel32.dll")>
    Private Shared Function CloseHandle(hObject As IntPtr) As Boolean
    End Function
    
    <DllImport("kernel32.dll")>
    Private Shared Function VirtualQueryEx(hProcess As IntPtr, lpAddress As IntPtr, ByRef lpBuffer As MEMORY_BASIC_INFORMATION, dwLength As UInteger) As UInteger
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function GetWindowThreadProcessId(hWnd As IntPtr, ByRef lpdwProcessId As UInteger) As UInteger
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function FindWindow(lpClassName As String, lpWindowName As String) As IntPtr
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function GetForegroundWindow() As IntPtr
    End Function
    
    Private Const PROCESS_VM_READ As UInteger = &H10
    Private Const PROCESS_QUERY_INFORMATION As UInteger = &H400
    
    <StructLayout(LayoutKind.Sequential)>
    Private Structure MEMORY_BASIC_INFORMATION
        Public BaseAddress As IntPtr
        Public AllocationBase As IntPtr
        Public AllocationProtect As UInteger
        Public RegionSize As UInteger
        Public State As UInteger
        Public Protect As UInteger
        Public Type As UInteger
    End Structure
    
    Public Sub New()
        ' Initialize memory reader
    End Sub
    
    Public Function ConnectToGame(processName As String) As Boolean
        Try
            ' Find the game process
            Dim processes() As Process = Process.GetProcessesByName(processName)
            If processes.Length = 0 Then
                Return False
            End If
            
            gameProcess = processes(0)
            gameHandle = OpenProcess(PROCESS_VM_READ Or PROCESS_QUERY_INFORMATION, False, gameProcess.Id)
            
            If gameHandle = IntPtr.Zero Then
                Return False
            End If
            
            ' Find the base address of the main module
            baseAddress = gameProcess.MainModule.BaseAddress
            isConnected = True
            
            Return True
        Catch ex As Exception
            Return False
        End Try
    End Function
    
    Public Function Disconnect() As Boolean
        Try
            If gameHandle <> IntPtr.Zero Then
                CloseHandle(gameHandle)
                gameHandle = IntPtr.Zero
            End If
            isConnected = False
            Return True
        Catch ex As Exception
            Return False
        End Try
    End Function
    
    Public Function ReadGameData() As GameData
        If Not isConnected Then
            Return Nothing
        End If
        
        Try
            Dim gameData As New GameData()
            
            ' Read player data
            gameData.PlayerHP = ReadInteger(baseAddress + PLAYER_HP_OFFSET)
            gameData.PlayerMP = ReadInteger(baseAddress + PLAYER_MP_OFFSET)
            gameData.PlayerX = ReadFloat(baseAddress + PLAYER_X_OFFSET)
            gameData.PlayerY = ReadFloat(baseAddress + PLAYER_Y_OFFSET)
            gameData.PlayerZ = ReadFloat(baseAddress + PLAYER_Z_OFFSET)
            gameData.PlayerLevel = ReadInteger(baseAddress + PLAYER_LEVEL_OFFSET)
            gameData.PlayerExperience = ReadLong(baseAddress + PLAYER_EXP_OFFSET)
            gameData.PlayerGold = ReadLong(baseAddress + PLAYER_GOLD_OFFSET)
            
            ' Calculate max HP/MP (these would need to be calculated based on level and stats)
            gameData.PlayerMaxHP = CalculateMaxHP(gameData.PlayerLevel)
            gameData.PlayerMaxMP = CalculateMaxMP(gameData.PlayerLevel)
            
            ' Read inventory
            gameData.InventorySlots = ReadInventory()
            
            ' Read nearby monsters
            gameData.NearbyMonsters = ReadNearbyMonsters()
            
            ' Read nearby items
            gameData.NearbyItems = ReadNearbyItems()
            
            ' Check if game window is focused
            gameData.IsGameFocused = IsGameWindowFocused()
            gameData.GameWindowHandle = GetGameWindowHandle()
            gameData.GameProcessId = gameProcess.Id
            
            Return gameData
        Catch ex As Exception
            Return Nothing
        End Try
    End Function
    
    Private Function ReadInteger(address As IntPtr) As Integer
        Try
            Dim buffer(3) As Byte
            Dim bytesRead As UInteger
            If ReadProcessMemory(gameHandle, address, Marshal.UnsafeAddrOfPinnedArrayElement(buffer, 0), 4, bytesRead) Then
                Return BitConverter.ToInt32(buffer, 0)
            End If
        Catch ex As Exception
        End Try
        Return 0
    End Function
    
    Private Function ReadFloat(address As IntPtr) As Single
        Try
            Dim buffer(3) As Byte
            Dim bytesRead As UInteger
            If ReadProcessMemory(gameHandle, address, Marshal.UnsafeAddrOfPinnedArrayElement(buffer, 0), 4, bytesRead) Then
                Return BitConverter.ToSingle(buffer, 0)
            End If
        Catch ex As Exception
        End Try
        Return 0.0F
    End Function
    
    Private Function ReadLong(address As IntPtr) As Long
        Try
            Dim buffer(7) As Byte
            Dim bytesRead As UInteger
            If ReadProcessMemory(gameHandle, address, Marshal.UnsafeAddrOfPinnedArrayElement(buffer, 0), 8, bytesRead) Then
                Return BitConverter.ToInt64(buffer, 0)
            End If
        Catch ex As Exception
        End Try
        Return 0
    End Function
    
    Private Function ReadString(address As IntPtr, maxLength As Integer) As String
        Try
            Dim buffer(maxLength - 1) As Byte
            Dim bytesRead As UInteger
            If ReadProcessMemory(gameHandle, address, Marshal.UnsafeAddrOfPinnedArrayElement(buffer, 0), maxLength, bytesRead) Then
                Return System.Text.Encoding.UTF8.GetString(buffer).TrimEnd(Chr(0))
            End If
        Catch ex As Exception
        End Try
        Return ""
    End Function
    
    Private Function CalculateMaxHP(level As Integer) As Integer
        ' This would need to be calculated based on the game's formula
        Return 100 + (level * 10)
    End Function
    
    Private Function CalculateMaxMP(level As Integer) As Integer
        ' This would need to be calculated based on the game's formula
        Return 50 + (level * 5)
    End Function
    
    Private Function ReadInventory() As List(Of InventorySlot)
        Dim inventory As New List(Of InventorySlot)()
        Try
            ' Read inventory slots (assuming 40 slots)
            For i As Integer = 0 To 39
                Dim slot As New InventorySlot()
                Dim slotAddress As IntPtr = baseAddress + INVENTORY_BASE_OFFSET + (i * 16) ' 16 bytes per slot
                
                slot.SlotIndex = i
                slot.ItemId = ReadInteger(slotAddress)
                slot.ItemCount = ReadInteger(slotAddress + 4)
                slot.ItemName = ReadString(slotAddress + 8, 32)
                slot.IsEmpty = (slot.ItemId = 0)
                
                If Not slot.IsEmpty Then
                    slot.ItemType = DetermineItemType(slot.ItemId)
                End If
                
                inventory.Add(slot)
            Next
        Catch ex As Exception
        End Try
        Return inventory
    End Function
    
    Private Function ReadNearbyMonsters() As List(Of Monster)
        Dim monsters As New List(Of Monster)()
        Try
            ' Read monster list (assuming max 50 monsters)
            For i As Integer = 0 To 49
                Dim monster As New Monster()
                Dim monsterAddress As IntPtr = baseAddress + MONSTER_LIST_OFFSET + (i * 64) ' 64 bytes per monster
                
                monster.Id = ReadInteger(monsterAddress)
                If monster.Id = 0 Then Continue For ' Empty slot
                
                monster.Name = ReadString(monsterAddress + 4, 32)
                monster.HP = ReadInteger(monsterAddress + 36)
                monster.MaxHP = ReadInteger(monsterAddress + 40)
                monster.X = ReadFloat(monsterAddress + 44)
                monster.Y = ReadFloat(monsterAddress + 48)
                monster.Z = ReadFloat(monsterAddress + 52)
                monster.Level = ReadInteger(monsterAddress + 56)
                monster.IsDead = (monster.HP <= 0)
                monster.MonsterType = DetermineMonsterType(monster.Level)
                
                monsters.Add(monster)
            Next
        Catch ex As Exception
        End Try
        Return monsters
    End Function
    
    Private Function ReadNearbyItems() As List(Of Item)
        Dim items As New List(Of Item)()
        Try
            ' Read item list (assuming max 100 items)
            For i As Integer = 0 To 99
                Dim item As New Item()
                Dim itemAddress As IntPtr = baseAddress + ITEM_LIST_OFFSET + (i * 48) ' 48 bytes per item
                
                item.Id = ReadInteger(itemAddress)
                If item.Id = 0 Then Continue For ' Empty slot
                
                item.Name = ReadString(itemAddress + 4, 32)
                item.X = ReadFloat(itemAddress + 36)
                item.Y = ReadFloat(itemAddress + 40)
                item.Z = ReadFloat(itemAddress + 44)
                item.ItemType = DetermineItemType(item.Id)
                item.IsLootable = True
                
                items.Add(item)
            Next
        Catch ex As Exception
        End Try
        Return items
    End Function
    
    Private Function DetermineItemType(itemId As Integer) As ItemType
        ' This would need to be based on the game's item ID ranges
        If itemId >= 1000 AndAlso itemId < 2000 Then
            Return ItemType.Weapon
        ElseIf itemId >= 2000 AndAlso itemId < 3000 Then
            Return ItemType.Armor
        ElseIf itemId >= 3000 AndAlso itemId < 4000 Then
            Return ItemType.Accessory
        ElseIf itemId >= 4000 AndAlso itemId < 5000 Then
            Return ItemType.Consumable
        ElseIf itemId >= 5000 AndAlso itemId < 6000 Then
            Return ItemType.Material
        Else
            Return ItemType.Other
        End If
    End Function
    
    Private Function DetermineMonsterType(level As Integer) As MonsterType
        If level >= 50 Then
            Return MonsterType.Boss
        ElseIf level >= 30 Then
            Return MonsterType.Elite
        Else
            Return MonsterType.Normal
        End If
    End Function
    
    Private Function IsGameWindowFocused() As Boolean
        Try
            Dim foregroundWindow As IntPtr = GetForegroundWindow()
            Dim processId As UInteger
            GetWindowThreadProcessId(foregroundWindow, processId)
            Return processId = gameProcess.Id
        Catch ex As Exception
            Return False
        End Try
    End Function
    
    Private Function GetGameWindowHandle() As IntPtr
        Try
            Return gameProcess.MainWindowHandle
        Catch ex As Exception
            Return IntPtr.Zero
        End Try
    End Function
    
    Public ReadOnly Property IsConnected As Boolean
        Get
            Return isConnected
        End Get
    End Property
    
    Public ReadOnly Property ProcessId As Integer
        Get
            If gameProcess IsNot Nothing Then
                Return gameProcess.Id
            End If
            Return 0
        End Get
    End Property
End Class