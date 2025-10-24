Imports System
Imports System.Drawing
Imports System.Windows.Forms

Public Class ConfigurationForm
    Private configuration As BotConfiguration
    Private originalConfiguration As BotConfiguration
    
    ' UI Controls
    Private WithEvents tabControl As TabControl
    Private WithEvents btnSave As Button
    Private WithEvents btnCancel As Button
    Private WithEvents btnReset As Button
    
    ' General tab controls
    Private WithEvents chkUsePotions As CheckBox
    Private WithEvents numHPotionThreshold As NumericUpDown
    Private WithEvents numMPotionThreshold As NumericUpDown
    Private WithEvents chkAutoAttack As CheckBox
    Private WithEvents numAttackRange As NumericUpDown
    Private WithEvents chkLootItems As CheckBox
    Private WithEvents numLootValueThreshold As NumericUpDown
    
    ' Safety tab controls
    Private WithEvents chkAntiDetection As CheckBox
    Private WithEvents numRandomDelayMin As NumericUpDown
    Private WithEvents numRandomDelayMax As NumericUpDown
    Private WithEvents numEmergencyStopHP As NumericUpDown
    Private WithEvents chkAutoReturnToTown As CheckBox
    Private WithEvents numTownReturnHP As NumericUpDown
    Private WithEvents numTownReturnMP As NumericUpDown
    
    ' Monster tab controls
    Private WithEvents txtTargetMonsters As TextBox
    Private WithEvents txtAvoidMonsters As TextBox
    Private WithEvents numMinMonsterLevel As NumericUpDown
    Private WithEvents numMaxMonsterLevel As NumericUpDown
    
    ' Farm area tab controls
    Private WithEvents numFarmAreaX As NumericUpDown
    Private WithEvents numFarmAreaY As NumericUpDown
    Private WithEvents numFarmAreaWidth As NumericUpDown
    Private WithEvents numFarmAreaHeight As NumericUpDown
    
    Public Sub New(config As BotConfiguration)
        configuration = config
        originalConfiguration = CloneConfiguration(config)
        InitializeComponent()
        LoadConfiguration()
    End Sub
    
    Private Sub InitializeComponent()
        ' Form setup
        Me.Text = "Bot Configuration"
        Me.Size = New Size(600, 500)
        Me.StartPosition = FormStartPosition.CenterParent
        Me.FormBorderStyle = FormBorderStyle.FixedDialog
        Me.MaximizeBox = False
        Me.MinimizeBox = False
        
        ' Create tab control
        tabControl = New TabControl()
        tabControl.Location = New Point(10, 10)
        tabControl.Size = New Size(560, 400)
        Me.Controls.Add(tabControl)
        
        ' Create tabs
        CreateGeneralTab()
        CreateSafetyTab()
        CreateMonsterTab()
        CreateFarmAreaTab()
        CreateAdvancedTab()
        
        ' Create buttons
        btnSave = New Button()
        btnSave.Text = "Save"
        btnSave.Location = New Point(400, 420)
        btnSave.Size = New Size(80, 25)
        btnSave.DialogResult = DialogResult.OK
        Me.Controls.Add(btnSave)
        
        btnCancel = New Button()
        btnCancel.Text = "Cancel"
        btnCancel.Location = New Point(490, 420)
        btnCancel.Size = New Size(80, 25)
        btnCancel.DialogResult = DialogResult.Cancel
        Me.Controls.Add(btnCancel)
        
        btnReset = New Button()
        btnReset.Text = "Reset"
        btnReset.Location = New Point(310, 420)
        btnReset.Size = New Size(80, 25)
        Me.Controls.Add(btnReset)
    End Sub
    
    Private Sub CreateGeneralTab()
        Dim tab As New TabPage("General")
        tabControl.TabPages.Add(tab)
        
        ' Potions section
        Dim lblPotions As New Label()
        lblPotions.Text = "Potions:"
        lblPotions.Location = New Point(20, 20)
        lblPotions.Size = New Size(100, 20)
        lblPotions.Font = New Font("Arial", 10, FontStyle.Bold)
        tab.Controls.Add(lblPotions)
        
        chkUsePotions = New CheckBox()
        chkUsePotions.Text = "Use Potions"
        chkUsePotions.Location = New Point(20, 50)
        chkUsePotions.Size = New Size(120, 20)
        tab.Controls.Add(chkUsePotions)
        
        Dim lblHPotion As New Label()
        lblHPotion.Text = "HP Potion Threshold:"
        lblHPotion.Location = New Point(40, 80)
        lblHPotion.Size = New Size(120, 20)
        tab.Controls.Add(lblHPotion)
        
        numHPotionThreshold = New NumericUpDown()
        numHPotionThreshold.Location = New Point(170, 78)
        numHPotionThreshold.Size = New Size(60, 20)
        numHPotionThreshold.Minimum = 1
        numHPotionThreshold.Maximum = 100
        tab.Controls.Add(numHPotionThreshold)
        
        Dim lblMPotion As New Label()
        lblMPotion.Text = "MP Potion Threshold:"
        lblMPotion.Location = New Point(40, 110)
        lblMPotion.Size = New Size(120, 20)
        tab.Controls.Add(lblMPotion)
        
        numMPotionThreshold = New NumericUpDown()
        numMPotionThreshold.Location = New Point(170, 108)
        numMPotionThreshold.Size = New Size(60, 20)
        numMPotionThreshold.Minimum = 1
        numMPotionThreshold.Maximum = 100
        tab.Controls.Add(numMPotionThreshold)
        
        ' Combat section
        Dim lblCombat As New Label()
        lblCombat.Text = "Combat:"
        lblCombat.Location = New Point(20, 150)
        lblCombat.Size = New Size(100, 20)
        lblCombat.Font = New Font("Arial", 10, FontStyle.Bold)
        tab.Controls.Add(lblCombat)
        
        chkAutoAttack = New CheckBox()
        chkAutoAttack.Text = "Auto Attack"
        chkAutoAttack.Location = New Point(20, 180)
        chkAutoAttack.Size = New Size(120, 20)
        tab.Controls.Add(chkAutoAttack)
        
        Dim lblAttackRange As New Label()
        lblAttackRange.Text = "Attack Range:"
        lblAttackRange.Location = New Point(40, 210)
        lblAttackRange.Size = New Size(100, 20)
        tab.Controls.Add(lblAttackRange)
        
        numAttackRange = New NumericUpDown()
        numAttackRange.Location = New Point(150, 208)
        numAttackRange.Size = New Size(80, 20)
        numAttackRange.Minimum = 50
        numAttackRange.Maximum = 500
        tab.Controls.Add(numAttackRange)
        
        ' Looting section
        Dim lblLooting As New Label()
        lblLooting.Text = "Looting:"
        lblLooting.Location = New Point(20, 250)
        lblLooting.Size = New Size(100, 20)
        lblLooting.Font = New Font("Arial", 10, FontStyle.Bold)
        tab.Controls.Add(lblLooting)
        
        chkLootItems = New CheckBox()
        chkLootItems.Text = "Loot Items"
        chkLootItems.Location = New Point(20, 280)
        chkLootItems.Size = New Size(120, 20)
        tab.Controls.Add(chkLootItems)
        
        Dim lblLootValue As New Label()
        lblLootValue.Text = "Min Item Value:"
        lblLootValue.Location = New Point(40, 310)
        lblLootValue.Size = New Size(100, 20)
        tab.Controls.Add(lblLootValue)
        
        numLootValueThreshold = New NumericUpDown()
        numLootValueThreshold.Location = New Point(150, 308)
        numLootValueThreshold.Size = New Size(80, 20)
        numLootValueThreshold.Minimum = 0
        numLootValueThreshold.Maximum = 1000000
        tab.Controls.Add(numLootValueThreshold)
    End Sub
    
    Private Sub CreateSafetyTab()
        Dim tab As New TabPage("Safety")
        tabControl.TabPages.Add(tab)
        
        ' Anti-detection section
        Dim lblAntiDetection As New Label()
        lblAntiDetection.Text = "Anti-Detection:"
        lblAntiDetection.Location = New Point(20, 20)
        lblAntiDetection.Size = New Size(120, 20)
        lblAntiDetection.Font = New Font("Arial", 10, FontStyle.Bold)
        tab.Controls.Add(lblAntiDetection)
        
        chkAntiDetection = New CheckBox()
        chkAntiDetection.Text = "Enable Anti-Detection"
        chkAntiDetection.Location = New Point(20, 50)
        chkAntiDetection.Size = New Size(150, 20)
        tab.Controls.Add(chkAntiDetection)
        
        Dim lblRandomDelay As New Label()
        lblRandomDelay.Text = "Random Delay (ms):"
        lblRandomDelay.Location = New Point(40, 80)
        lblRandomDelay.Size = New Size(120, 20)
        tab.Controls.Add(lblRandomDelay)
        
        numRandomDelayMin = New NumericUpDown()
        numRandomDelayMin.Location = New Point(170, 78)
        numRandomDelayMin.Size = New Size(60, 20)
        numRandomDelayMin.Minimum = 100
        numRandomDelayMin.Maximum = 10000
        tab.Controls.Add(numRandomDelayMin)
        
        Dim lblTo As New Label()
        lblTo.Text = "to"
        lblTo.Location = New Point(240, 80)
        lblTo.Size = New Size(20, 20)
        tab.Controls.Add(lblTo)
        
        numRandomDelayMax = New NumericUpDown()
        numRandomDelayMax.Location = New Point(260, 78)
        numRandomDelayMax.Size = New Size(60, 20)
        numRandomDelayMax.Minimum = 100
        numRandomDelayMax.Maximum = 10000
        tab.Controls.Add(numRandomDelayMax)
        
        ' Emergency section
        Dim lblEmergency As New Label()
        lblEmergency.Text = "Emergency:"
        lblEmergency.Location = New Point(20, 120)
        lblEmergency.Size = New Size(100, 20)
        lblEmergency.Font = New Font("Arial", 10, FontStyle.Bold)
        tab.Controls.Add(lblEmergency)
        
        Dim lblEmergencyHP As New Label()
        lblEmergencyHP.Text = "Emergency Stop HP:"
        lblEmergencyHP.Location = New Point(40, 150)
        lblEmergencyHP.Size = New Size(120, 20)
        tab.Controls.Add(lblEmergencyHP)
        
        numEmergencyStopHP = New NumericUpDown()
        numEmergencyStopHP.Location = New Point(170, 148)
        numEmergencyStopHP.Size = New Size(60, 20)
        numEmergencyStopHP.Minimum = 1
        numEmergencyStopHP.Maximum = 100
        tab.Controls.Add(numEmergencyStopHP)
        
        ' Town return section
        Dim lblTownReturn As New Label()
        lblTownReturn.Text = "Town Return:"
        lblTownReturn.Location = New Point(20, 190)
        lblTownReturn.Size = New Size(100, 20)
        lblTownReturn.Font = New Font("Arial", 10, FontStyle.Bold)
        tab.Controls.Add(lblTownReturn)
        
        chkAutoReturnToTown = New CheckBox()
        chkAutoReturnToTown.Text = "Auto Return to Town"
        chkAutoReturnToTown.Location = New Point(20, 220)
        chkAutoReturnToTown.Size = New Size(150, 20)
        tab.Controls.Add(chkAutoReturnToTown)
        
        Dim lblTownHP As New Label()
        lblTownHP.Text = "Return HP Threshold:"
        lblTownHP.Location = New Point(40, 250)
        lblTownHP.Size = New Size(120, 20)
        tab.Controls.Add(lblTownHP)
        
        numTownReturnHP = New NumericUpDown()
        numTownReturnHP.Location = New Point(170, 248)
        numTownReturnHP.Size = New Size(60, 20)
        numTownReturnHP.Minimum = 1
        numTownReturnHP.Maximum = 100
        tab.Controls.Add(numTownReturnHP)
        
        Dim lblTownMP As New Label()
        lblTownMP.Text = "Return MP Threshold:"
        lblTownMP.Location = New Point(40, 280)
        lblTownMP.Size = New Size(120, 20)
        tab.Controls.Add(lblTownMP)
        
        numTownReturnMP = New NumericUpDown()
        numTownReturnMP.Location = New Point(170, 278)
        numTownReturnMP.Size = New Size(60, 20)
        numTownReturnMP.Minimum = 1
        numTownReturnMP.Maximum = 100
        tab.Controls.Add(numTownReturnMP)
    End Sub
    
    Private Sub CreateMonsterTab()
        Dim tab As New TabPage("Monsters")
        tabControl.TabPages.Add(tab)
        
        ' Target monsters section
        Dim lblTargetMonsters As New Label()
        lblTargetMonsters.Text = "Target Monsters (comma-separated):"
        lblTargetMonsters.Location = New Point(20, 20)
        lblTargetMonsters.Size = New Size(200, 20)
        tab.Controls.Add(lblTargetMonsters)
        
        txtTargetMonsters = New TextBox()
        txtTargetMonsters.Location = New Point(20, 45)
        txtTargetMonsters.Size = New Size(500, 60)
        txtTargetMonsters.Multiline = True
        txtTargetMonsters.ScrollBars = ScrollBars.Vertical
        tab.Controls.Add(txtTargetMonsters)
        
        ' Avoid monsters section
        Dim lblAvoidMonsters As New Label()
        lblAvoidMonsters.Text = "Avoid Monsters (comma-separated):"
        lblAvoidMonsters.Location = New Point(20, 120)
        lblAvoidMonsters.Size = New Size(200, 20)
        tab.Controls.Add(lblAvoidMonsters)
        
        txtAvoidMonsters = New TextBox()
        txtAvoidMonsters.Location = New Point(20, 145)
        txtAvoidMonsters.Size = New Size(500, 60)
        txtAvoidMonsters.Multiline = True
        txtAvoidMonsters.ScrollBars = ScrollBars.Vertical
        tab.Controls.Add(txtAvoidMonsters)
        
        ' Level range section
        Dim lblLevelRange As New Label()
        lblLevelRange.Text = "Monster Level Range:"
        lblLevelRange.Location = New Point(20, 220)
        lblLevelRange.Size = New Size(150, 20)
        lblLevelRange.Font = New Font("Arial", 10, FontStyle.Bold)
        tab.Controls.Add(lblLevelRange)
        
        Dim lblMinLevel As New Label()
        lblMinLevel.Text = "Min Level:"
        lblMinLevel.Location = New Point(40, 250)
        lblMinLevel.Size = New Size(80, 20)
        tab.Controls.Add(lblMinLevel)
        
        numMinMonsterLevel = New NumericUpDown()
        numMinMonsterLevel.Location = New Point(130, 248)
        numMinMonsterLevel.Size = New Size(60, 20)
        numMinMonsterLevel.Minimum = 1
        numMinMonsterLevel.Maximum = 100
        tab.Controls.Add(numMinMonsterLevel)
        
        Dim lblMaxLevel As New Label()
        lblMaxLevel.Text = "Max Level:"
        lblMaxLevel.Location = New Point(200, 250)
        lblMaxLevel.Size = New Size(80, 20)
        tab.Controls.Add(lblMaxLevel)
        
        numMaxMonsterLevel = New NumericUpDown()
        numMaxMonsterLevel.Location = New Point(290, 248)
        numMaxMonsterLevel.Size = New Size(60, 20)
        numMaxMonsterLevel.Minimum = 1
        numMaxMonsterLevel.Maximum = 100
        tab.Controls.Add(numMaxMonsterLevel)
    End Sub
    
    Private Sub CreateFarmAreaTab()
        Dim tab As New TabPage("Farm Area")
        tabControl.TabPages.Add(tab)
        
        ' Farm area section
        Dim lblFarmArea As New Label()
        lblFarmArea.Text = "Farm Area Coordinates:"
        lblFarmArea.Location = New Point(20, 20)
        lblFarmArea.Size = New Size(150, 20)
        lblFarmArea.Font = New Font("Arial", 10, FontStyle.Bold)
        tab.Controls.Add(lblFarmArea)
        
        Dim lblX As New Label()
        lblX.Text = "X:"
        lblX.Location = New Point(40, 50)
        lblX.Size = New Size(20, 20)
        tab.Controls.Add(lblX)
        
        numFarmAreaX = New NumericUpDown()
        numFarmAreaX.Location = New Point(70, 48)
        numFarmAreaX.Size = New Size(80, 20)
        numFarmAreaX.Minimum = 0
        numFarmAreaX.Maximum = 10000
        tab.Controls.Add(numFarmAreaX)
        
        Dim lblY As New Label()
        lblY.Text = "Y:"
        lblY.Location = New Point(160, 50)
        lblY.Size = New Size(20, 20)
        tab.Controls.Add(lblY)
        
        numFarmAreaY = New NumericUpDown()
        numFarmAreaY.Location = New Point(190, 48)
        numFarmAreaY.Size = New Size(80, 20)
        numFarmAreaY.Minimum = 0
        numFarmAreaY.Maximum = 10000
        tab.Controls.Add(numFarmAreaY)
        
        Dim lblWidth As New Label()
        lblWidth.Text = "Width:"
        lblWidth.Location = New Point(40, 80)
        lblWidth.Size = New Size(40, 20)
        tab.Controls.Add(lblWidth)
        
        numFarmAreaWidth = New NumericUpDown()
        numFarmAreaWidth.Location = New Point(90, 78)
        numFarmAreaWidth.Size = New Size(80, 20)
        numFarmAreaWidth.Minimum = 100
        numFarmAreaWidth.Maximum = 5000
        tab.Controls.Add(numFarmAreaWidth)
        
        Dim lblHeight As New Label()
        lblHeight.Text = "Height:"
        lblHeight.Location = New Point(180, 80)
        lblHeight.Size = New Size(40, 20)
        tab.Controls.Add(lblHeight)
        
        numFarmAreaHeight = New NumericUpDown()
        numFarmAreaHeight.Location = New Point(230, 78)
        numFarmAreaHeight.Size = New Size(80, 20)
        numFarmAreaHeight.Minimum = 100
        numFarmAreaHeight.Maximum = 5000
        tab.Controls.Add(numFarmAreaHeight)
        
        ' Instructions
        Dim lblInstructions As New Label()
        lblInstructions.Text = "Set the area where the bot should farm. The bot will move randomly within this area when no targets are found."
        lblInstructions.Location = New Point(20, 120)
        lblInstructions.Size = New Size(500, 40)
        lblInstructions.ForeColor = Color.Gray
        tab.Controls.Add(lblInstructions)
    End Sub
    
    Private Sub CreateAdvancedTab()
        Dim tab As New TabPage("Advanced")
        tabControl.TabPages.Add(tab)
        
        ' This tab would contain advanced settings like skill rotation, item filters, etc.
        ' For now, just add a placeholder
        Dim lblPlaceholder As New Label()
        lblPlaceholder.Text = "Advanced settings will be added here in future versions."
        lblPlaceholder.Location = New Point(20, 20)
        lblPlaceholder.Size = New Size(500, 20)
        lblPlaceholder.ForeColor = Color.Gray
        tab.Controls.Add(lblPlaceholder)
    End Sub
    
    Private Sub LoadConfiguration()
        Try
            ' Load general settings
            chkUsePotions.Checked = configuration.UsePotions
            numHPotionThreshold.Value = configuration.HPotionThreshold
            numMPotionThreshold.Value = configuration.MPotionThreshold
            chkAutoAttack.Checked = configuration.AutoAttack
            numAttackRange.Value = configuration.AttackRange
            chkLootItems.Checked = configuration.LootItems
            numLootValueThreshold.Value = configuration.LootValueThreshold
            
            ' Load safety settings
            chkAntiDetection.Checked = configuration.AntiDetection
            numRandomDelayMin.Value = configuration.RandomDelayMin
            numRandomDelayMax.Value = configuration.RandomDelayMax
            numEmergencyStopHP.Value = configuration.EmergencyStopHP
            chkAutoReturnToTown.Checked = configuration.AutoReturnToTown
            numTownReturnHP.Value = configuration.TownReturnHP
            numTownReturnMP.Value = configuration.TownReturnMP
            
            ' Load monster settings
            txtTargetMonsters.Text = String.Join(", ", configuration.TargetMonsterNames)
            txtAvoidMonsters.Text = String.Join(", ", configuration.AvoidMonsterNames)
            numMinMonsterLevel.Value = configuration.MinMonsterLevel
            numMaxMonsterLevel.Value = configuration.MaxMonsterLevel
            
            ' Load farm area settings
            numFarmAreaX.Value = configuration.FarmArea.X
            numFarmAreaY.Value = configuration.FarmArea.Y
            numFarmAreaWidth.Value = configuration.FarmArea.Width
            numFarmAreaHeight.Value = configuration.FarmArea.Height
        Catch ex As Exception
            MessageBox.Show("Error loading configuration: " & ex.Message, "Error", MessageBoxButtons.OK, MessageBoxIcon.Error)
        End Try
    End Sub
    
    Private Sub SaveConfiguration()
        Try
            ' Save general settings
            configuration.UsePotions = chkUsePotions.Checked
            configuration.HPotionThreshold = CInt(numHPotionThreshold.Value)
            configuration.MPotionThreshold = CInt(numMPotionThreshold.Value)
            configuration.AutoAttack = chkAutoAttack.Checked
            configuration.AttackRange = CInt(numAttackRange.Value)
            configuration.LootItems = chkLootItems.Checked
            configuration.LootValueThreshold = CLng(numLootValueThreshold.Value)
            
            ' Save safety settings
            configuration.AntiDetection = chkAntiDetection.Checked
            configuration.RandomDelayMin = CInt(numRandomDelayMin.Value)
            configuration.RandomDelayMax = CInt(numRandomDelayMax.Value)
            configuration.EmergencyStopHP = CInt(numEmergencyStopHP.Value)
            configuration.AutoReturnToTown = chkAutoReturnToTown.Checked
            configuration.TownReturnHP = CInt(numTownReturnHP.Value)
            configuration.TownReturnMP = CInt(numTownReturnMP.Value)
            
            ' Save monster settings
            configuration.TargetMonsterNames = New List(Of String)(txtTargetMonsters.Text.Split(","c).Select(Function(s) s.Trim()).Where(Function(s) Not String.IsNullOrEmpty(s)))
            configuration.AvoidMonsterNames = New List(Of String)(txtAvoidMonsters.Text.Split(","c).Select(Function(s) s.Trim()).Where(Function(s) Not String.IsNullOrEmpty(s)))
            configuration.MinMonsterLevel = CInt(numMinMonsterLevel.Value)
            configuration.MaxMonsterLevel = CInt(numMaxMonsterLevel.Value)
            
            ' Save farm area settings
            configuration.FarmArea = New RectangleF(CSng(numFarmAreaX.Value), CSng(numFarmAreaY.Value), CSng(numFarmAreaWidth.Value), CSng(numFarmAreaHeight.Value))
        Catch ex As Exception
            MessageBox.Show("Error saving configuration: " & ex.Message, "Error", MessageBoxButtons.OK, MessageBoxIcon.Error)
        End Try
    End Sub
    
    Private Function CloneConfiguration(config As BotConfiguration) As BotConfiguration
        ' Create a deep copy of the configuration
        Dim clone As New BotConfiguration()
        
        clone.UsePotions = config.UsePotions
        clone.HPotionThreshold = config.HPotionThreshold
        clone.MPotionThreshold = config.MPotionThreshold
        clone.AutoAttack = config.AutoAttack
        clone.AttackRange = config.AttackRange
        clone.LootItems = config.LootItems
        clone.LootValueThreshold = config.LootValueThreshold
        clone.AntiDetection = config.AntiDetection
        clone.RandomDelayMin = config.RandomDelayMin
        clone.RandomDelayMax = config.RandomDelayMax
        clone.EmergencyStopHP = config.EmergencyStopHP
        clone.AutoReturnToTown = config.AutoReturnToTown
        clone.TownReturnHP = config.TownReturnHP
        clone.TownReturnMP = config.TownReturnMP
        clone.TargetMonsterNames = New List(Of String)(config.TargetMonsterNames)
        clone.AvoidMonsterNames = New List(Of String)(config.AvoidMonsterNames)
        clone.MinMonsterLevel = config.MinMonsterLevel
        clone.MaxMonsterLevel = config.MaxMonsterLevel
        clone.FarmArea = config.FarmArea
        
        Return clone
    End Function
    
    Private Sub btnSave_Click(sender As Object, e As EventArgs) Handles btnSave.Click
        SaveConfiguration()
        Me.DialogResult = DialogResult.OK
        Me.Close()
    End Sub
    
    Private Sub btnCancel_Click(sender As Object, e As EventArgs) Handles btnCancel.Click
        ' Restore original configuration
        configuration = originalConfiguration
        Me.DialogResult = DialogResult.Cancel
        Me.Close()
    End Sub
    
    Private Sub btnReset_Click(sender As Object, e As EventArgs) Handles btnReset.Click
        If MessageBox.Show("Are you sure you want to reset all settings to default?", "Reset Configuration", MessageBoxButtons.YesNo, MessageBoxIcon.Question) = DialogResult.Yes Then
            configuration = New BotConfiguration()
            LoadConfiguration()
        End If
    End Sub
End Class