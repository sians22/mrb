# Mobile2BGlobal Farm Bot

A comprehensive farming automation system for Mobile2BGlobal (Metin2-like game built with Unreal Engine 4.27 and VB.NET).

## Features

### 🤖 Core Bot Functionality
- **Auto Attack**: Automatically attacks monsters within range
- **Auto Pickup**: Collects items dropped by monsters
- **Auto Potion**: Uses health and mana potions when needed
- **Auto Skills**: Uses character skills for optimal farming
- **Auto Repair**: Automatically repairs equipment
- **Auto Sell**: Sells unwanted items (optional)

### 🛡️ Safety Features
- **Health Threshold**: Configurable health percentage for potion usage
- **Mana Threshold**: Configurable mana percentage for potion usage
- **Emergency Teleport**: Teleports when health drops critically low
- **Anti-Detection**: Random delays and human-like behavior patterns
- **Process Monitoring**: Monitors game process and memory

### 🎯 Farming Configuration
- **Multiple Farming Areas**: Pre-configured farming locations
- **Monster Filtering**: Target specific monster types and levels
- **Distance Control**: Maximum distance for monster targeting
- **Farming Modes**: Aggressive, Balanced, or Safe farming styles
- **Respawn Timing**: Configurable respawn wait times

### 🔧 Advanced Features
- **Memory Scanning**: Direct memory access for game data
- **DLL Injection**: Injects custom code into game process
- **External Process**: Works as external automation tool
- **Real-time Monitoring**: Live stats and status updates
- **Comprehensive Logging**: Detailed activity logs

## Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Windows 10/11 (for game integration)
- Mobile2BGlobal game client
- Administrator privileges (for memory access)

### Setup
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`

## Usage

### 1. Game Connection
1. Launch Mobile2BGlobal game
2. Open the farm bot dashboard
3. Configure connection settings:
   - Process Name: `mobile2bglobal.exe`
   - Window Title: `Mobile2BGlobal`
   - Injection Method: Choose between DLL, Memory, or External

### 2. Bot Configuration
1. **General Settings**:
   - Enable/disable auto features
   - Configure potion usage
   - Set repair and selling options

2. **Safety Settings**:
   - Set health threshold (default: 70%)
   - Set mana threshold (default: 50%)
   - Enable emergency teleport
   - Configure anti-detection features

3. **Farming Settings**:
   - Select farming mode (Aggressive/Balanced/Safe)
   - Choose target level preference
   - Set maximum distance for targeting
   - Configure respawn timing

### 3. Area Selection
Choose from pre-configured farming areas:
- **Goblin Cave** (Level 1-10): Goblins, Goblin Warriors
- **Wolf Forest** (Level 5-15): Wolves, Dire Wolves
- **Orc Valley** (Level 10-20): Orcs, Orc Warriors
- **Dragon Cave** (Level 20+): Dragons, Dragon Lords

### 4. Starting the Bot
1. Ensure game is running and character is logged in
2. Click "Start Bot" button
3. Monitor the dashboard for real-time stats
4. Check logs for detailed activity information

## Technical Details

### Memory Offsets
The bot uses specific memory offsets to read game data. These offsets need to be updated based on game version:

```vb
Public Structure GameOffsets
    ' Player Stats
    Public Shared ReadOnly PlayerHealth As IntPtr = New IntPtr(&H12345678)
    Public Shared ReadOnly PlayerMana As IntPtr = New IntPtr(&H1234567C)
    ' ... more offsets
End Structure
```

### VB.NET Integration
The bot includes a comprehensive VB.NET integration layer for:
- Memory reading/writing
- Process injection
- Window manipulation
- Input simulation

### Web Interface
Modern React-based dashboard with:
- Real-time statistics
- Configuration management
- Log monitoring
- Status indicators

## Safety Considerations

### Anti-Detection Measures
- Random delays between actions
- Human-like movement patterns
- Variable timing for skills and attacks
- Process monitoring to avoid detection

### Risk Management
- Health threshold monitoring
- Emergency teleport functionality
- Automatic potion usage
- Safe farming area selection

### Legal Notice
This bot is for educational purposes only. Use at your own risk. The developers are not responsible for any account bans or other consequences.

## Troubleshooting

### Common Issues

1. **Bot won't connect to game**:
   - Ensure game is running
   - Check process name and window title
   - Run as administrator
   - Verify game version compatibility

2. **Memory reading errors**:
   - Update memory offsets for current game version
   - Check if game has anti-cheat protection
   - Verify process permissions

3. **Bot not attacking monsters**:
   - Check farming area selection
   - Verify monster level settings
   - Ensure character is not dead
   - Check distance settings

4. **Performance issues**:
   - Reduce update frequency
   - Disable unnecessary features
   - Check system resources

### Debug Mode
Enable debug logging to troubleshoot issues:
1. Open browser developer tools
2. Check console for detailed logs
3. Monitor network requests
4. Verify memory access

## Development

### Project Structure
```
src/
├── pages/
│   └── FarmBotDashboard.jsx    # Main bot interface
├── services/
│   └── FarmBotService.js       # Bot logic and automation
├── lib/
│   └── GameIntegration.vb      # VB.NET integration layer
└── components/
    └── ui/                     # UI components
```

### Adding New Features
1. Update `FarmBotService.js` for new functionality
2. Modify `GameIntegration.vb` for game interaction
3. Update dashboard UI in `FarmBotDashboard.jsx`
4. Test thoroughly before deployment

### Memory Offset Updates
When game updates, memory offsets may change:
1. Use memory scanning tools to find new offsets
2. Update `GameOffsets` structure in VB.NET file
3. Test with small changes first
4. Verify all functionality works

## Support

For support and updates:
- Check the logs for error messages
- Verify game version compatibility
- Update memory offsets if needed
- Report issues with detailed logs

## License

This project is for educational purposes only. Use at your own risk.

---

**Disclaimer**: This bot is designed for educational and research purposes. The use of automation tools in online games may violate the game's terms of service and could result in account suspension or banning. Users are responsible for their own actions and any consequences that may arise from using this software.