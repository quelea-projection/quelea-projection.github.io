# Advanced settings

Quelea holds a few additional settings that on one hand require a bit
more work from the user to set up, but on the other hand allows you to
fine-tune Quelea for your needs.

## VLCARG

Older Quelea versions supported `.vlcarg` files for VLC capture devices and video backgrounds. Quelea 2027.0 uses GStreamer for video playback, so the old VLC command-line instructions should not be assumed to work. If you need a live camera background, ask on the [Quelea forum](https://quelea.discourse.group/) about a supported setup for your platform.

## Manually adding settings

Some settings can be changed in `quelea.properties`. Close Quelea first and
make a backup of the file, then open it in a plain text editor such as Notepad.
It is normally in the `.quelea` folder in your home directory; see
[Moving or copying settings](Moving_copying_settings) for the Snap location.
Edit existing entries or add the settings below, save the file and restart
Quelea. Test the result before using it during a service.

### CCLI number
Quelea can display your organisation's CCLI licence number with song and
copyright information. Check your licence terms for the requirements that
apply to you. To set the number here, add the following to `quelea.properties`,
replacing `1234` with your licence number:

```
church.ccli.num=1234
```

You can also add the CCLI licence number [via the user options](General_tab#ccli-number "Setting the CCLI number").

### Fade in/out adjustments

There is an option to edit the fade in/out duration in milliseconds. 
So if you are not pleased with the standard duration, these are
the lines you need to edit or add:

```
logo.fade.duration=1000
black.fade.duration=1000
clear.fade.duration=1000
```

Quelea uses one second by default, but you can change the
number to any amount of time you would like Quelea to use when it fades in to
logo, black or clear. A higher number means slower fade (e.g. 2500 = 2.5
seconds) and a lower number means faster (e.g. 500 = 0.5 seconds).

### Margins

You can also edit the margins that Quelea uses when it is projecting. 
Add the following lines and adjust the number to the percentage of 
the screen you want to use (0.9 corresponds to 90%).

```
lyric.width.bound=0.9
lyric.height.bound=0.9
```

### Automatically extend projection window to a recently plugged in device

Another setting you can change by editing “quelea.properties” is if you
want the projection screen to be automatically extended when you plug in
a projector. If you know for sure that you will not use [Stage View](Stage_View "Stage View"), 
this might be a good option in case you have a cable with a glitch
or are worried that it might be disconnected in the middle of a service.
Without this option, you always need to set up the [screen output
manually](Display_tab "Display tab").

To enable this feature, add the following line to the properties file.

```
use.auto.extend=true
```

### Adjust fade transition speed

If you have activated the setting [Use fade transition between slides](General_tab#use-fade-transition-between-slides)
and you are not pleased with the default behaviour, you can adjust the settings
with the following lines. The time values are in milliseconds.

```
slide.transition.duration.in=750
slide.transition.duration.out=400
```

-----



[← Server Settings tab](Server_Settings_tab "Server Settings tab")
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; [Chapter 5 - Shortcuts and other things that
are good to know
→](Shortcuts_and_other_things_that_are_good_to_know "Shortcuts and other things that
are good to know")

---
