# Mobile2BGlobal Farm Bot

A comprehensive automated farming bot for the Mobile2BGlobal game (Metin2-like game built with Unreal Engine 4.27 and VB.NET).

## ⚠️ IMPORTANT DISCLAIMER

**This bot is for educational purposes only. Using automated tools in online games may violate the game's Terms of Service and could result in account suspension or banning. Use at your own risk.**

## Features

### Core Functionality
- **Memory Reading**: Direct memory access to read game data (HP, MP, coordinates, inventory, monsters, items)
- **Input Simulation**: Automated mouse and keyboard input with human-like patterns
- **Pattern Recognition**: Screen analysis to detect game elements and states
- **Safety Management**: Anti-detection measures and emergency stop functionality

### Farming Features
- **Auto Attack**: Automatically target and attack monsters within specified range
- **Smart Targeting**: Filter monsters by name, level, and type
- **Auto Looting**: Collect items based on value and type filters
- **Potion Management**: Automatic HP/MP potion usage
- **Town Return**: Automatic return to town when health/mana is low
- **Farm Area**: Define specific areas for farming

### Safety Features
- **Anti-Detection**: Random delays and human-like behavior patterns
- **Emergency Stop**: Multiple safety triggers to prevent character death
- **Error Handling**: Robust error recovery and logging
- **Configuration**: Extensive customization options

## Requirements

- Windows 10/11 (64-bit)
- .NET Framework 4.8
- Visual Studio 2019 or later (for building from source)
- Administrator privileges (required for memory access)

## Installation

1. **Download the bot files** to a folder on your computer
2. **Run as Administrator** (right-click → "Run as administrator")
3. **Configure the bot** using the built-in configuration form
4. **Start the game** (Mobile2BGlobal)
5. **Enter the process name** in the bot (default: "Mobile2BGlobal")
6. **Click "Start Bot"**

## Configuration

### General Settings
- **Use Potions**: Enable automatic potion usage
- **HP/MP Thresholds**: Set when to use potions
- **Auto Attack**: Enable automatic monster targeting
- **Attack Range**: Maximum distance for attacking monsters
- **Loot Items**: Enable automatic item collection
- **Min Item Value**: Minimum value threshold for looting

### Safety Settings
- **Anti-Detection**: Enable human-like behavior patterns
- **Random Delays**: Set minimum and maximum delays between actions
- **Emergency Stop HP**: HP level that triggers emergency stop
- **Auto Return to Town**: Enable automatic town return
- **Town Return Thresholds**: HP/MP levels for town return

### Monster Settings
- **Target Monsters**: List of monster names to attack (comma-separated)
- **Avoid Monsters**: List of monster names to avoid (comma-separated)
- **Level Range**: Minimum and maximum monster levels to target

### Farm Area Settings
- **Coordinates**: Set the farming area boundaries
- **Width/Height**: Define the farming area size

## Usage Instructions

1. **Start the Game**: Launch Mobile2BGlobal
2. **Position Your Character**: Move to your desired farming location
3. **Open the Bot**: Run the bot as administrator
4. **Configure Settings**: Click "Config" to set up your preferences
5. **Connect**: Enter the game process name and click "Start Bot"
6. **Monitor**: Watch the bot's status and statistics
7. **Emergency Stop**: Use the red "EMERGENCY STOP" button if needed

## Memory Offsets

**⚠️ IMPORTANT**: The memory offsets in the code are placeholder values and need to be updated for the actual game. You'll need to:

1. Use a memory scanner (like Cheat Engine) to find the correct offsets
2. Update the constants in `GameMemoryReader.vb`
3. Test and verify the offsets work correctly

### Key Offsets to Find:
- Player HP/MP addresses
- Player coordinates (X, Y, Z)
- Player level and experience
- Inventory base address
- Monster list address
- Item list address

## Safety Guidelines

1. **Always run as Administrator** for proper memory access
2. **Test in safe areas** before using in dangerous zones
3. **Monitor the bot** regularly to ensure it's working correctly
4. **Use emergency stop** if anything goes wrong
5. **Keep backups** of your character and items
6. **Don't leave unattended** for extended periods

## Troubleshooting

### Common Issues

**Bot won't connect to game:**
- Ensure the game is running
- Check the process name is correct
- Run the bot as administrator
- Verify the game is not protected by anti-cheat

**Memory reading fails:**
- Update memory offsets for your game version
- Check if the game has memory protection
- Ensure the bot has proper permissions

**Bot stops unexpectedly:**
- Check the log for error messages
- Verify game window is focused
- Check if emergency conditions were triggered

**Performance issues:**
- Reduce the update frequency
- Disable unnecessary features
- Close other applications

## Legal Notice

This software is provided for educational and research purposes only. The authors are not responsible for any consequences of using this software, including but not limited to:

- Account suspension or banning
- Loss of in-game items or progress
- Violation of game Terms of Service
- Any other legal or technical issues

## Technical Details

### Architecture
- **Language**: VB.NET (.NET Framework 4.8)
- **UI Framework**: Windows Forms
- **Memory Access**: Windows API (ReadProcessMemory)
- **Input Simulation**: Windows API (SendMessage, PostMessage)
- **Pattern Recognition**: Custom image processing algorithms

### File Structure
```
Mobile2BGlobalFarmBot/
├── Core/
│   ├── BotEngine.vb          # Main bot logic
│   ├── GameMemoryReader.vb   # Memory reading
│   ├── InputSimulator.vb     # Input automation
│   ├── PatternRecognition.vb # Screen analysis
│   └── SafetyManager.vb      # Safety features
├── Models/
│   ├── GameData.vb           # Game data structures
│   └── BotConfiguration.vb   # Configuration models
├── Forms/
│   ├── MainForm.vb           # Main interface
│   └── ConfigurationForm.vb  # Settings interface
└── My Project/               # Project files
```

## Contributing

If you want to contribute to this project:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Version History

- **v1.0.0**: Initial release with basic farming functionality

## Support

For support and updates, please check the project repository or contact the development team.

---

**Remember: Use this bot responsibly and in accordance with the game's Terms of Service.**