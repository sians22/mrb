Imports System
Imports System.Runtime.InteropServices
Imports System.Drawing
Imports System.Threading
Imports System.Windows.Forms

Public Class InputSimulator
    Private gameWindowHandle As IntPtr
    Private random As New Random()
    
    ' Windows API declarations for input simulation
    <DllImport("user32.dll")>
    Private Shared Function SendMessage(hWnd As IntPtr, Msg As UInteger, wParam As IntPtr, lParam As IntPtr) As IntPtr
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function PostMessage(hWnd As IntPtr, Msg As UInteger, wParam As IntPtr, lParam As IntPtr) As Boolean
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function SetForegroundWindow(hWnd As IntPtr) As Boolean
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function GetWindowRect(hWnd As IntPtr, ByRef lpRect As RECT) As Boolean
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function ClientToScreen(hWnd As IntPtr, ByRef lpPoint As Point) As Boolean
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function SetCursorPos(x As Integer, y As Integer) As Boolean
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function mouse_event(dwFlags As UInteger, dx As Integer, dy As Integer, dwData As UInteger, dwExtraInfo As IntPtr) As Boolean
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function keybd_event(bVk As Byte, bScan As Byte, dwFlags As UInteger, dwExtraInfo As IntPtr) As Boolean
    End Function
    
    <DllImport("user32.dll")>
    Private Shared Function MapVirtualKey(uCode As UInteger, uMapType As UInteger) As UInteger
    End Function
    
    ' Constants for input messages
    Private Const WM_LBUTTONDOWN As UInteger = &H201
    Private Const WM_LBUTTONUP As UInteger = &H202
    Private Const WM_RBUTTONDOWN As UInteger = &H204
    Private Const WM_RBUTTONUP As UInteger = &H205
    Private Const WM_KEYDOWN As UInteger = &H100
    Private Const WM_KEYUP As UInteger = &H101
    Private Const WM_CHAR As UInteger = &H102
    
    ' Mouse event flags
    Private Const MOUSEEVENTF_LEFTDOWN As UInteger = &H2
    Private Const MOUSEEVENTF_LEFTUP As UInteger = &H4
    Private Const MOUSEEVENTF_RIGHTDOWN As UInteger = &H8
    Private Const MOUSEEVENTF_RIGHTUP As UInteger = &H10
    Private Const MOUSEEVENTF_MIDDLEDOWN As UInteger = &H20
    Private Const MOUSEEVENTF_MIDDLEUP As UInteger = &H40
    Private Const MOUSEEVENTF_ABSOLUTE As UInteger = &H8000
    
    ' Keyboard event flags
    Private Const KEYEVENTF_KEYDOWN As UInteger = &H0
    Private Const KEYEVENTF_KEYUP As UInteger = &H2
    Private Const KEYEVENTF_EXTENDEDKEY As UInteger = &H1
    
    <StructLayout(LayoutKind.Sequential)>
    Private Structure RECT
        Public Left As Integer
        Public Top As Integer
        Public Right As Integer
        Public Bottom As Integer
    End Structure
    
    Public Sub New()
        ' Initialize input simulator
    End Sub
    
    Public Sub SetGameWindow(handle As IntPtr)
        gameWindowHandle = handle
    End Sub
    
    Public Function FocusGameWindow() As Boolean
        If gameWindowHandle = IntPtr.Zero Then Return False
        Return SetForegroundWindow(gameWindowHandle)
    End Function
    
    Public Sub LeftClick(x As Integer, y As Integer)
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            ' Convert client coordinates to screen coordinates
            Dim clientPoint As New Point(x, y)
            ClientToScreen(gameWindowHandle, clientPoint)
            
            ' Set cursor position
            SetCursorPos(clientPoint.X, clientPoint.Y)
            
            ' Send mouse down and up messages
            Dim lParam As IntPtr = New IntPtr((y << 16) Or (x And &HFFFF))
            PostMessage(gameWindowHandle, WM_LBUTTONDOWN, IntPtr.Zero, lParam)
            Thread.Sleep(50) ' Small delay between down and up
            PostMessage(gameWindowHandle, WM_LBUTTONUP, IntPtr.Zero, lParam)
            
            ' Add random delay to avoid detection
            Thread.Sleep(random.Next(50, 150))
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub RightClick(x As Integer, y As Integer)
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            ' Convert client coordinates to screen coordinates
            Dim clientPoint As New Point(x, y)
            ClientToScreen(gameWindowHandle, clientPoint)
            
            ' Set cursor position
            SetCursorPos(clientPoint.X, clientPoint.Y)
            
            ' Send mouse down and up messages
            Dim lParam As IntPtr = New IntPtr((y << 16) Or (x And &HFFFF))
            PostMessage(gameWindowHandle, WM_RBUTTONDOWN, IntPtr.Zero, lParam)
            Thread.Sleep(50)
            PostMessage(gameWindowHandle, WM_RBUTTONUP, IntPtr.Zero, lParam)
            
            Thread.Sleep(random.Next(50, 150))
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub PressKey(key As Keys)
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            Dim scanCode As UInteger = MapVirtualKey(CUInt(key), 0)
            Dim lParam As IntPtr = New IntPtr(scanCode << 16)
            
            ' Send key down
            PostMessage(gameWindowHandle, WM_KEYDOWN, New IntPtr(key), lParam)
            Thread.Sleep(50)
            ' Send key up
            PostMessage(gameWindowHandle, WM_KEYUP, New IntPtr(key), lParam)
            
            Thread.Sleep(random.Next(50, 150))
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub PressKeyCombo(key1 As Keys, key2 As Keys)
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            ' Press first key
            PressKey(key1)
            Thread.Sleep(50)
            ' Press second key
            PressKey(key2)
            Thread.Sleep(50)
            ' Release second key
            PressKey(key2)
            Thread.Sleep(50)
            ' Release first key
            PressKey(key1)
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub SendChatMessage(message As String)
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            ' Press Enter to open chat
            PressKey(Keys.Enter)
            Thread.Sleep(100)
            
            ' Send each character
            For Each c As Char In message
                Dim keyCode As Keys = ConvertCharToKey(c)
                If keyCode <> Keys.None Then
                    PressKey(keyCode)
                End If
            Next
            
            ' Press Enter to send message
            PressKey(Keys.Enter)
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub MoveToPosition(targetX As Single, targetY As Single, currentX As Single, currentY As Single)
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            ' Calculate direction and distance
            Dim deltaX As Single = targetX - currentX
            Dim deltaY As Single = targetY - currentY
            Dim distance As Single = Math.Sqrt(deltaX * deltaX + deltaY * deltaY)
            
            If distance < 5.0F Then Return ' Already close enough
            
            ' Calculate movement direction
            Dim angle As Double = Math.Atan2(deltaY, deltaX)
            Dim degrees As Double = angle * 180.0 / Math.PI
            
            ' Convert to game coordinates (assuming 800x600 game window)
            Dim gameX As Integer = CInt(400 + deltaX * 10) ' Center + offset
            Dim gameY As Integer = CInt(300 + deltaY * 10) ' Center + offset
            
            ' Clamp to window bounds
            gameX = Math.Max(0, Math.Min(800, gameX))
            gameY = Math.Max(0, Math.Min(600, gameY))
            
            ' Right-click to move
            RightClick(gameX, gameY)
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub AttackTarget()
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            ' Left-click to attack (assuming target is already selected)
            LeftClick(400, 300) ' Center of screen
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub UseSkill(skillKey As Keys)
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            PressKey(skillKey)
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub UseItem(slotNumber As Integer)
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            ' Press the slot number key (1-9, 0 for 10)
            Dim key As Keys = Keys.None
            If slotNumber >= 1 AndAlso slotNumber <= 9 Then
                key = CType(slotNumber + 48, Keys) ' Convert to number keys
            ElseIf slotNumber = 10 Then
                key = Keys.D0
            End If
            
            If key <> Keys.None Then
                PressKey(key)
            End If
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub LootItem(x As Integer, y As Integer)
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            ' Right-click on item to loot
            RightClick(x, y)
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub RandomMouseMovement()
        If gameWindowHandle = IntPtr.Zero Then Return
        
        Try
            ' Move mouse to random position within game window
            Dim x As Integer = random.Next(100, 700)
            Dim y As Integer = random.Next(100, 500)
            LeftClick(x, y)
        Catch ex As Exception
            ' Handle error silently
        End Try
    End Sub
    
    Public Sub RandomDelay(minMs As Integer, maxMs As Integer)
        Thread.Sleep(random.Next(minMs, maxMs))
    End Sub
    
    Private Function ConvertCharToKey(c As Char) As Keys
        ' Convert character to Keys enum
        Select Case c
            Case "a"c To "z"c
                Return CType(AscW(c) - AscW("a"c) + AscW(Keys.A), Keys)
            Case "A"c To "Z"c
                Return CType(AscW(c) - AscW("A"c) + AscW(Keys.A), Keys)
            Case "0"c To "9"c
                Return CType(AscW(c) - AscW("0"c) + AscW(Keys.D0), Keys)
            Case " "c
                Return Keys.Space
            Case vbCr
                Return Keys.Enter
            Case Else
                Return Keys.None
        End Select
    End Function
    
    Public Sub EmergencyStop()
        ' Press Escape key to stop any ongoing actions
        If gameWindowHandle <> IntPtr.Zero Then
            PressKey(Keys.Escape)
        End If
    End Sub
End Class