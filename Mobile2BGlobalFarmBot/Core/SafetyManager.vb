Imports System
Imports System.Collections.Generic
Imports System.Threading
Imports System.IO

Public Class SafetyManager
    Private random As New Random()
    Private lastActionTime As DateTime = DateTime.Now
    Private actionCount As Integer = 0
    Private isEmergencyStop As Boolean = False
    Private logFile As String = "bot_safety.log"
    
    ' Safety thresholds
    Private Const MAX_ACTIONS_PER_MINUTE As Integer = 30
    Private Const MIN_ACTION_DELAY As Integer = 1000 ' 1 second
    Private Const MAX_ACTION_DELAY As Integer = 5000 ' 5 seconds
    Private Const ANTI_DETECTION_DELAY As Integer = 30000 ' 30 seconds
    Private Const EMERGENCY_HP_THRESHOLD As Integer = 20
    Private Const EMERGENCY_MP_THRESHOLD As Integer = 10
    
    ' Anti-detection patterns
    Private humanLikeDelays As New List(Of Integer) From {1200, 1500, 1800, 2000, 2500, 3000, 3500, 4000}
    Private randomMovements As New List(Of String) From {"look_around", "check_inventory", "random_click", "pause"}
    
    Public Event EmergencyStopTriggered As EventHandler(Of String)
    Public Event SafetyWarning As EventHandler(Of String)
    
    Public Sub New()
        ' Initialize safety manager
        LogMessage("SafetyManager initialized")
    End Sub
    
    Public Function CanPerformAction() As Boolean
        If isEmergencyStop Then
            Return False
        End If
        
        ' Check if too many actions in short time
        If actionCount > MAX_ACTIONS_PER_MINUTE Then
            LogMessage("Too many actions detected, cooling down...")
            Thread.Sleep(60000) ' Wait 1 minute
            actionCount = 0
        End If
        
        ' Check minimum delay between actions
        Dim timeSinceLastAction As TimeSpan = DateTime.Now - lastActionTime
        If timeSinceLastAction.TotalMilliseconds < MIN_ACTION_DELAY Then
            Return False
        End If
        
        Return True
    End Function
    
    Public Sub RecordAction()
        lastActionTime = DateTime.Now
        actionCount += 1
        
        ' Reset counter every minute
        If actionCount > MAX_ACTIONS_PER_MINUTE Then
            actionCount = 0
        End If
    End Sub
    
    Public Sub AddHumanLikeDelay()
        Dim delay As Integer = humanLikeDelays(random.Next(humanLikeDelays.Count))
        Thread.Sleep(delay)
    End Sub
    
    Public Sub AddRandomDelay()
        Dim delay As Integer = random.Next(MIN_ACTION_DELAY, MAX_ACTION_DELAY)
        Thread.Sleep(delay)
    End Sub
    
    Public Sub PerformAntiDetectionAction()
        Try
            Dim action As String = randomMovements(random.Next(randomMovements.Count))
            
            Select Case action
                Case "look_around"
                    PerformLookAround()
                Case "check_inventory"
                    PerformInventoryCheck()
                Case "random_click"
                    PerformRandomClick()
                Case "pause"
                    PerformPause()
            End Select
            
            LogMessage($"Anti-detection action performed: {action}")
        Catch ex As Exception
            LogMessage($"Error in anti-detection action: {ex.Message}")
        End Try
    End Sub
    
    Public Function CheckEmergencyConditions(gameData As GameData) As Boolean
        If gameData Is Nothing Then Return False
        
        ' Check HP threshold
        If gameData.PlayerHP <= EMERGENCY_HP_THRESHOLD Then
            TriggerEmergencyStop($"Player HP critically low: {gameData.PlayerHP}")
            Return True
        End If
        
        ' Check MP threshold
        If gameData.PlayerMP <= EMERGENCY_MP_THRESHOLD Then
            TriggerEmergencyStop($"Player MP critically low: {gameData.PlayerMP}")
            Return True
        End If
        
        ' Check if player is dead
        If gameData.PlayerHP <= 0 Then
            TriggerEmergencyStop("Player is dead!")
            Return True
        End If
        
        ' Check if game is not focused (potential detection)
        If Not gameData.IsGameFocused Then
            LogMessage("Game window not focused - potential detection risk")
            Return False
        End If
        
        Return False
    End Function
    
    Public Sub TriggerEmergencyStop(reason As String)
        isEmergencyStop = True
        LogMessage($"EMERGENCY STOP TRIGGERED: {reason}")
        RaiseEvent EmergencyStopTriggered(Me, reason)
    End Sub
    
    Public Sub ResetEmergencyStop()
        isEmergencyStop = False
        LogMessage("Emergency stop reset")
    End Sub
    
    Public Function IsEmergencyStopActive() As Boolean
        Return isEmergencyStop
    End Function
    
    Public Sub PerformLookAround()
        ' Simulate looking around by moving mouse to different positions
        Try
            Dim positions As New List(Of Point) From {
                New Point(200, 200),
                New Point(600, 200),
                New Point(200, 400),
                New Point(600, 400),
                New Point(400, 300)
            }
            
            For Each pos As Point In positions
                ' This would need to be integrated with the input simulator
                Thread.Sleep(random.Next(500, 1000))
            Next
        Catch ex As Exception
            LogMessage($"Error in look around: {ex.Message}")
        End Try
    End Sub
    
    Public Sub PerformInventoryCheck()
        ' Simulate checking inventory
        Try
            ' Press inventory key (I)
            Thread.Sleep(random.Next(1000, 2000))
            ' Close inventory
            Thread.Sleep(random.Next(500, 1000))
        Catch ex As Exception
            LogMessage($"Error in inventory check: {ex.Message}")
        End Try
    End Sub
    
    Public Sub PerformRandomClick()
        ' Perform random click in safe area
        Try
            Dim x As Integer = random.Next(100, 700)
            Dim y As Integer = random.Next(100, 500)
            ' This would need to be integrated with the input simulator
            Thread.Sleep(random.Next(500, 1500))
        Catch ex As Exception
            LogMessage($"Error in random click: {ex.Message}")
        End Try
    End Sub
    
    Public Sub PerformPause()
        ' Pause for random duration
        Dim pauseTime As Integer = random.Next(2000, 8000)
        Thread.Sleep(pauseTime)
    End Sub
    
    Public Sub ValidateGameState(gameData As GameData) As Boolean
        If gameData Is Nothing Then
            LogMessage("Game data is null - potential connection issue")
            Return False
        End If
        
        ' Check if player position is valid
        If gameData.PlayerX = 0 AndAlso gameData.PlayerY = 0 AndAlso gameData.PlayerZ = 0 Then
            LogMessage("Invalid player position detected")
            Return False
        End If
        
        ' Check if HP/MP values are reasonable
        If gameData.PlayerHP < 0 OrElse gameData.PlayerHP > gameData.PlayerMaxHP Then
            LogMessage("Invalid HP value detected")
            Return False
        End If
        
        If gameData.PlayerMP < 0 OrElse gameData.PlayerMP > gameData.PlayerMaxMP Then
            LogMessage("Invalid MP value detected")
            Return False
        End If
        
        Return True
    End Function
    
    Public Sub HandleError(errorMessage As String)
        LogMessage($"Error handled: {errorMessage}")
        
        ' Implement error recovery strategies
        Select Case errorMessage.ToLower()
            Case Contains("connection")
                LogMessage("Connection error - attempting to reconnect...")
                ' Implement reconnection logic
            Case Contains("memory")
                LogMessage("Memory error - restarting memory reader...")
                ' Implement memory reader restart
            Case Contains("input")
                LogMessage("Input error - resetting input simulator...")
                ' Implement input simulator reset
            Case Else
                LogMessage("Unknown error - performing general recovery...")
                ' Implement general recovery
        End Select
    End Sub
    
    Public Sub LogMessage(message As String)
        Try
            Dim logEntry As String = $"{DateTime.Now:yyyy-MM-dd HH:mm:ss} - {message}"
            File.AppendAllText(logFile, logEntry + vbCrLf)
        Catch ex As Exception
            ' Handle logging error silently
        End Try
    End Sub
    
    Public Sub ClearLog()
        Try
            If File.Exists(logFile) Then
                File.Delete(logFile)
            End If
        Catch ex As Exception
            LogMessage($"Error clearing log: {ex.Message}")
        End Try
    End Sub
    
    Public Function GetSafetyReport() As String
        Dim report As String = "=== BOT SAFETY REPORT ===" & vbCrLf
        report += $"Actions performed: {actionCount}" & vbCrLf
        report += $"Last action: {lastActionTime:yyyy-MM-dd HH:mm:ss}" & vbCrLf
        report += $"Emergency stop active: {isEmergencyStop}" & vbCrLf
        report += $"Log file: {logFile}" & vbCrLf
        report += "=========================" & vbCrLf
        
        Return report
    End Function
    
    Public Sub Dispose()
        LogMessage("SafetyManager disposed")
    End Sub
End Class