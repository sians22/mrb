Imports System.Drawing

Public Class BotConfiguration
    Public Property FarmArea As RectangleF
    Public Property TargetMonsterNames As List(Of String)
    Public Property AvoidMonsterNames As List(Of String)
    Public Property MinMonsterLevel As Integer
    Public Property MaxMonsterLevel As Integer
    Public Property HPThreshold As Integer
    Public Property MPThreshold As Integer
    Public Property UsePotions As Boolean
    Public Property HPotionThreshold As Integer
    Public Property MPotionThreshold As Integer
    Public Property LootItems As Boolean
    Public Property LootValueThreshold As Long
    Public Property LootItemTypes As List(Of ItemType)
    Public Property AutoAttack As Boolean
    Public Property AttackRange As Single
    Public Property UseSkills As Boolean
    Public Property SkillRotation As List(Of String)
    Public Property MovementSpeed As Integer
    Public Property AntiDetection As Boolean
    Public Property RandomDelayMin As Integer
    Public Property RandomDelayMax As Integer
    Public Property EmergencyStopHP As Integer
    Public Property AutoReturnToTown As Boolean
    Public Property TownReturnHP As Integer
    Public Property TownReturnMP As Integer
    Public Property RestorePosition As PointF
    Public Property UseTeleport As Boolean
    Public Property TeleportCooldown As Integer
    Public Property AutoSell As Boolean
    Public Property SellItemTypes As List(Of ItemType)
    Public Property AutoRepair As Boolean
    Public Property RepairThreshold As Integer
    Public Property AutoSkillUpgrade As Boolean
    Public Property SkillUpgradePriority As List(Of String)
    Public Property LoggingEnabled As Boolean
    Public Property LogLevel As LogLevel
    Public Property SaveScreenshots As Boolean
    Public Property ScreenshotInterval As Integer
    Public Property AntiAFK As Boolean
    Public Property AFKActionInterval As Integer
    Public Property AFKActions As List(Of String)
End Class

Public Enum LogLevel
    Debug
    Info
    Warning
    Error
End Enum

Public Class FarmStrategy
    Public Property Name As String
    Public Property Description As String
    Public Property Configuration As BotConfiguration
    Public Property IsActive As Boolean
End Class

Public Class HotkeyConfiguration
    Public Property StartStopBot As Keys
    Public Property EmergencyStop As Keys
    Public Property TogglePause As Keys
    Public Property OpenConfig As Keys
    Public Property TakeScreenshot As Keys
End Class