Imports System.Drawing

Public Class GameData
    Public Property PlayerHP As Integer
    Public Property PlayerMP As Integer
    Public Property PlayerMaxHP As Integer
    Public Property PlayerMaxMP As Integer
    Public Property PlayerX As Single
    Public Property PlayerY As Single
    Public Property PlayerZ As Single
    Public Property PlayerLevel As Integer
    Public Property PlayerExperience As Long
    Public Property PlayerGold As Long
    Public Property IsInCombat As Boolean
    Public Property TargetHP As Integer
    Public Property TargetDistance As Single
    Public Property InventorySlots As List(Of InventorySlot)
    Public Property NearbyMonsters As List(Of Monster)
    Public Property NearbyItems As List(Of Item)
    Public Property CurrentMap As String
    Public Property IsGameFocused As Boolean
    Public Property GameWindowHandle As IntPtr
    Public Property GameProcessId As Integer
End Class

Public Class InventorySlot
    Public Property SlotIndex As Integer
    Public Property ItemId As Integer
    Public Property ItemName As String
    Public Property ItemCount As Integer
    Public Property IsEmpty As Boolean
    Public Property ItemType As ItemType
End Class

Public Class Monster
    Public Property Id As Integer
    Public Property Name As String
    Public Property HP As Integer
    Public Property MaxHP As Integer
    Public Property X As Single
    Public Property Y As Single
    Public Property Z As Single
    Public Property Distance As Single
    Public Property Level As Integer
    Public Property IsDead As Boolean
    Public Property IsTargeted As Boolean
    Public Property MonsterType As MonsterType
End Class

Public Class Item
    Public Property Id As Integer
    Public Property Name As String
    Public Property X As Single
    Public Property Y As Single
    Public Property Z As Single
    Public Property Distance As Single
    Public Property ItemType As ItemType
    Public Property Value As Long
    Public Property IsLootable As Boolean
End Class

Public Enum ItemType
    Weapon
    Armor
    Accessory
    Consumable
    Material
    Quest
    Other
End Enum

Public Enum MonsterType
    Normal
    Elite
    Boss
    Quest
    Event
End Enum

Public Class BotStatus
    Public Property IsRunning As Boolean
    Public Property CurrentAction As String
    Public Property StartTime As DateTime
    Public Property MonstersKilled As Integer
    Public Property ItemsLooted As Integer
    Public Property ExperienceGained As Long
    Public Property GoldEarned As Long
    Public Property LastError As String
    Public Property ErrorCount As Integer
End Class