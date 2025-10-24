Imports System
Imports System.Drawing
Imports System.Windows.Forms

Public Class MainForm
    Private botEngine As BotEngine
    Private configurationForm As ConfigurationForm
    Private isInitialized As Boolean = False
    
    ' UI Controls
    Private WithEvents btnStart As Button
    Private WithEvents btnStop As Button
    Private WithEvents btnPause As Button
    Private WithEvents btnConfig As Button
    Private WithEvents btnEmergencyStop As Button
    Private WithEvents txtProcessName As TextBox
    Private WithEvents lblStatus As Label
    Private WithEvents lblMonstersKilled As Label
    Private WithEvents lblItemsLooted As Label
    Private WithEvents lblExperienceGained As Label
    Private WithEvents lblGoldEarned As Label
    Private WithEvents lblErrorCount As Label
    Private WithEvents txtLog As TextBox
    Private WithEvents timer As Timer
    
    Public Sub New()
        InitializeComponent()
        InitializeBot()
    End Sub
    
    Private Sub InitializeComponent()
        ' Form setup
        Me.Text = "Mobile2BGlobal Farm Bot v1.0"
        Me.Size = New Size(800, 600)
        Me.StartPosition = FormStartPosition.CenterScreen
        Me.FormBorderStyle = FormBorderStyle.FixedSingle
        Me.MaximizeBox = False
        
        ' Create controls
        CreateControls()
        SetupLayout()
    End Sub
    
    Private Sub CreateControls()
        ' Process name input
        Dim lblProcess As New Label()
        lblProcess.Text = "Game Process Name:"
        lblProcess.Location = New Point(20, 20)
        lblProcess.Size = New Size(120, 20)
        Me.Controls.Add(lblProcess)
        
        txtProcessName = New TextBox()
        txtProcessName.Text = "Mobile2BGlobal"
        txtProcessName.Location = New Point(150, 18)
        txtProcessName.Size = New Size(150, 20)
        Me.Controls.Add(txtProcessName)
        
        ' Control buttons
        btnStart = New Button()
        btnStart.Text = "Start Bot"
        btnStart.Location = New Point(320, 16)
        btnStart.Size = New Size(80, 25)
        btnStart.BackColor = Color.LightGreen
        Me.Controls.Add(btnStart)
        
        btnStop = New Button()
        btnStop.Text = "Stop Bot"
        btnStop.Location = New Point(410, 16)
        btnStop.Size = New Size(80, 25)
        btnStop.BackColor = Color.LightCoral
        btnStop.Enabled = False
        Me.Controls.Add(btnStop)
        
        btnPause = New Button()
        btnPause.Text = "Pause"
        btnPause.Location = New Point(500, 16)
        btnPause.Size = New Size(80, 25)
        btnPause.BackColor = Color.LightYellow
        btnPause.Enabled = False
        Me.Controls.Add(btnPause)
        
        btnConfig = New Button()
        btnConfig.Text = "Config"
        btnConfig.Location = New Point(590, 16)
        btnConfig.Size = New Size(80, 25)
        btnConfig.BackColor = Color.LightBlue
        Me.Controls.Add(btnConfig)
        
        btnEmergencyStop = New Button()
        btnEmergencyStop.Text = "EMERGENCY STOP"
        btnEmergencyStop.Location = New Point(320, 50)
        btnEmergencyStop.Size = New Size(150, 30)
        btnEmergencyStop.BackColor = Color.Red
        btnEmergencyStop.ForeColor = Color.White
        btnEmergencyStop.Font = New Font("Arial", 10, FontStyle.Bold)
        Me.Controls.Add(btnEmergencyStop)
        
        ' Status labels
        lblStatus = New Label()
        lblStatus.Text = "Status: Not Connected"
        lblStatus.Location = New Point(20, 100)
        lblStatus.Size = New Size(400, 20)
        lblStatus.ForeColor = Color.Red
        Me.Controls.Add(lblStatus)
        
        ' Statistics labels
        Dim lblStats As New Label()
        lblStats.Text = "Statistics:"
        lblStats.Location = New Point(20, 130)
        lblStats.Size = New Size(100, 20)
        lblStats.Font = New Font("Arial", 10, FontStyle.Bold)
        Me.Controls.Add(lblStats)
        
        lblMonstersKilled = New Label()
        lblMonstersKilled.Text = "Monsters Killed: 0"
        lblMonstersKilled.Location = New Point(20, 155)
        lblMonstersKilled.Size = New Size(150, 20)
        Me.Controls.Add(lblMonstersKilled)
        
        lblItemsLooted = New Label()
        lblItemsLooted.Text = "Items Looted: 0"
        lblItemsLooted.Location = New Point(180, 155)
        lblItemsLooted.Size = New Size(150, 20)
        Me.Controls.Add(lblItemsLooted)
        
        lblExperienceGained = New Label()
        lblExperienceGained.Text = "Experience Gained: 0"
        lblExperienceGained.Location = New Point(20, 180)
        lblExperienceGained.Size = New Size(150, 20)
        Me.Controls.Add(lblExperienceGained)
        
        lblGoldEarned = New Label()
        lblGoldEarned.Text = "Gold Earned: 0"
        lblGoldEarned.Location = New Point(180, 180)
        lblGoldEarned.Size = New Size(150, 20)
        Me.Controls.Add(lblGoldEarned)
        
        lblErrorCount = New Label()
        lblErrorCount.Text = "Errors: 0"
        lblErrorCount.Location = New Point(340, 155)
        lblErrorCount.Size = New Size(100, 20)
        lblErrorCount.ForeColor = Color.Red
        Me.Controls.Add(lblErrorCount)
        
        ' Log textbox
        Dim lblLog As New Label()
        lblLog.Text = "Bot Log:"
        lblLog.Location = New Point(20, 220)
        lblLog.Size = New Size(100, 20)
        lblLog.Font = New Font("Arial", 10, FontStyle.Bold)
        Me.Controls.Add(lblLog)
        
        txtLog = New TextBox()
        txtLog.Location = New Point(20, 245)
        txtLog.Size = New Size(740, 300)
        txtLog.Multiline = True
        txtLog.ScrollBars = ScrollBars.Vertical
        txtLog.ReadOnly = True
        txtLog.Font = New Font("Consolas", 9)
        Me.Controls.Add(txtLog)
        
        ' Timer for UI updates
        timer = New Timer()
        timer.Interval = 1000 ' 1 second
        timer.Enabled = True
    End Sub
    
    Private Sub SetupLayout()
        ' Set up tab order
        txtProcessName.TabIndex = 1
        btnStart.TabIndex = 2
        btnStop.TabIndex = 3
        btnPause.TabIndex = 4
        btnConfig.TabIndex = 5
        btnEmergencyStop.TabIndex = 6
    End Sub
    
    Private Sub InitializeBot()
        botEngine = New BotEngine()
        
        ' Subscribe to bot events
        AddHandler botEngine.StatusChanged, AddressOf OnBotStatusChanged
        AddHandler botEngine.ErrorOccurred, AddressOf OnBotErrorOccurred
        AddHandler botEngine.MonsterKilled, AddressOf OnMonsterKilled
        AddHandler botEngine.ItemLooted, AddressOf OnItemLooted
        
        LogMessage("Bot engine initialized")
    End Sub
    
    Private Sub btnStart_Click(sender As Object, e As EventArgs) Handles btnStart.Click
        Try
            If Not isInitialized Then
                ' Initialize bot with process name
                If botEngine.Initialize(txtProcessName.Text) Then
                    isInitialized = True
                    LogMessage("Connected to game process: " & txtProcessName.Text)
                Else
                    LogMessage("Failed to connect to game process: " & txtProcessName.Text)
                    Return
                End If
            End If
            
            botEngine.StartBot()
            btnStart.Enabled = False
            btnStop.Enabled = True
            btnPause.Enabled = True
            LogMessage("Bot started")
        Catch ex As Exception
            LogMessage("Error starting bot: " & ex.Message)
        End Try
    End Sub
    
    Private Sub btnStop_Click(sender As Object, e As EventArgs) Handles btnStop.Click
        Try
            botEngine.StopBot()
            btnStart.Enabled = True
            btnStop.Enabled = False
            btnPause.Enabled = False
            LogMessage("Bot stopped")
        Catch ex As Exception
            LogMessage("Error stopping bot: " & ex.Message)
        End Try
    End Sub
    
    Private Sub btnPause_Click(sender As Object, e As EventArgs) Handles btnPause.Click
        Try
            If botEngine.IsRunning Then
                If btnPause.Text = "Pause" Then
                    botEngine.PauseBot()
                    btnPause.Text = "Resume"
                    LogMessage("Bot paused")
                Else
                    botEngine.ResumeBot()
                    btnPause.Text = "Pause"
                    LogMessage("Bot resumed")
                End If
            End If
        Catch ex As Exception
            LogMessage("Error pausing/resuming bot: " & ex.Message)
        End Try
    End Sub
    
    Private Sub btnConfig_Click(sender As Object, e As EventArgs) Handles btnConfig.Click
        Try
            If configurationForm Is Nothing OrElse configurationForm.IsDisposed Then
                configurationForm = New ConfigurationForm(botEngine.Configuration)
            End If
            
            configurationForm.Show()
            configurationForm.BringToFront()
        Catch ex As Exception
            LogMessage("Error opening configuration: " & ex.Message)
        End Try
    End Sub
    
    Private Sub btnEmergencyStop_Click(sender As Object, e As EventArgs) Handles btnEmergencyStop.Click
        Try
            botEngine.EmergencyStop()
            btnStart.Enabled = True
            btnStop.Enabled = False
            btnPause.Enabled = False
            LogMessage("EMERGENCY STOP ACTIVATED!")
        Catch ex As Exception
            LogMessage("Error during emergency stop: " & ex.Message)
        End Try
    End Sub
    
    Private Sub timer_Tick(sender As Object, e As EventArgs) Handles timer.Tick
        Try
            UpdateUI()
        Catch ex As Exception
            ' Handle timer error silently
        End Try
    End Sub
    
    Private Sub UpdateUI()
        If botEngine IsNot Nothing AndAlso botEngine.Status IsNot Nothing Then
            Dim status As BotStatus = botEngine.Status
            
            ' Update status label
            If status.IsRunning Then
                lblStatus.Text = "Status: Running - " & status.CurrentAction
                lblStatus.ForeColor = Color.Green
            Else
                lblStatus.Text = "Status: Stopped - " & status.CurrentAction
                lblStatus.ForeColor = Color.Red
            End If
            
            ' Update statistics
            lblMonstersKilled.Text = "Monsters Killed: " & status.MonstersKilled
            lblItemsLooted.Text = "Items Looted: " & status.ItemsLooted
            lblExperienceGained.Text = "Experience Gained: " & status.ExperienceGained
            lblGoldEarned.Text = "Gold Earned: " & status.GoldEarned
            lblErrorCount.Text = "Errors: " & status.ErrorCount
            
            ' Update button states
            btnStart.Enabled = Not status.IsRunning
            btnStop.Enabled = status.IsRunning
            btnPause.Enabled = status.IsRunning
        End If
    End Sub
    
    Private Sub OnBotStatusChanged(sender As Object, e As BotStatus)
        ' Status updates are handled by the timer
    End Sub
    
    Private Sub OnBotErrorOccurred(sender As Object, e As String)
        LogMessage("ERROR: " & e)
    End Sub
    
    Private Sub OnMonsterKilled(sender As Object, e As Monster)
        LogMessage("Monster killed: " & e.Name)
    End Sub
    
    Private Sub OnItemLooted(sender As Object, e As Item)
        LogMessage("Item looted: " & e.Name)
    End Sub
    
    Private Sub LogMessage(message As String)
        Try
            If txtLog.InvokeRequired Then
                txtLog.Invoke(New Action(Of String)(AddressOf LogMessage), message)
                Return
            End If
            
            Dim logEntry As String = DateTime.Now.ToString("HH:mm:ss") & " - " & message
            txtLog.AppendText(logEntry & vbCrLf)
            txtLog.SelectionStart = txtLog.Text.Length
            txtLog.ScrollToCaret()
        Catch ex As Exception
            ' Handle logging error silently
        End Try
    End Sub
    
    Protected Overrides Sub OnFormClosing(e As FormClosingEventArgs)
        Try
            If botEngine IsNot Nothing AndAlso botEngine.IsRunning Then
                botEngine.StopBot()
            End If
            botEngine?.Dispose()
        Catch ex As Exception
            ' Handle disposal error silently
        End Try
        MyBase.OnFormClosing(e)
    End Sub
End Class