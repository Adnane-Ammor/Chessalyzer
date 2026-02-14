# Chessalyzer

An extension that analyzes your Chess.com games for free!

## Description

This extension simply waits for you to finish a match on Chess.com, then it opens a new tab and shows you your previous game!

### Dependencies

* NONE, just a modern web browser (so far only tested on Firefox)

### Installing

#### Firefox (I only tested it here)

* Download the source code as a ZIP from GitHub.
    (You can also clone the repo using the terminal)
* Type `about:debugging` on the URL bar then press Enter.
* Click on "This Firefox".
* Then click "Load temporary extension".
* When the file explorer opens, head to the directory where you downloaded the source code.
* Open the "Chessalyzer" folder.
* Select `manifest.json`.
* Now the extension should be loaded in.

*Click on the Extensions icon, then next to "Chessalyzer" click on the gear icon, and tick the "pin" option. This is to make sure the extension stays on the toolbar.*
*This might or might not work on other browsers as well, I have not personally tested it to know*

### Executing program

* On the top right, click on the extension's icon (right now it's a paw).
* Once you see the "Input your Chess.com username" popup, you just... do what it says, duuuh.
* After typing it, click on "Save username".
* If it's succesful there should be an oversized alert, just click on the blue OK button.
* To make sure your username has beem properly saved, click then click again on the extension, you should now see your username next to "Saved username:".
* Now play a match on Chess.com.
* Once you're done, it will open a new window with WintrChess, where you will find your latest game's analysis automatically!

## Authors

Adnane Ammor  
[My LinkedIn](https://www.linkedin.com/in/adnane-ammor)

## Version History

* 0.1
  * Initial Release

## License

This project is licensed under the GPLv3 License - see the LICENSE.md file for details

## Acknowledgments

* README templace by: [DomPizzie](https://gist.github.com/DomPizzie/7a5ff55ffa9081f2de27c315f5018afc)

* Thanks to DeepSeek and Gemini for helping me write the code.

* And thank you to any future contributors to this project!
