# Troubleshooting

If you cannot find the answer to the problem you are looking for here,
search for your issue in the [discussion group](https://quelea.discourse.group). If you cannot
find any information about your issues there already, feel free to ask a
new question.

## The video background flickers as it repeats

Quelea 2027.0 uses GStreamer for video playback. If a background flickers,
try another video file and check that GStreamer is available. If the problem
persists, reproduce it and share the [debug log](Debug_log) and details of
your operating system and video file on the [forum](https://quelea.discourse.group/).

## My animations/transitions in a presentation do not appear

Try to use the native [PowerPoint or OpenOffice
support](Presentations_tab "Presentations tab") instead. The built-in
presentation feature converts your presentation to a set of images and
will therefore not preserve any transitions or any other effects you
might have added. There is no flawless solution yet due to technical
difficulties, so use the solution you feel best suits your needs or use
separate software for your presentation needs.

## The font size is too small

The font size is automatically calculated based on how much text there is per section, so these may help:

* Try to split the text into more sections by adding a blank line
* Set a [maximum amount of verses per slide for a Bible passage](Bible_tab#layout-of-bible-passages "Bible tab")
* Change the [maximum font size](General_tab#maximum-font-size "Bible tab") to a higher value
* Lower the [maximum amount of characters per line](General_tab#maximum-characters-per-line "Bible tab")
* Uncheck the [uniform font size](General_tab#use-uniform-font-size "Bible tab")

## GStreamer is not found

Quelea uses GStreamer to play video and audio, including video backgrounds.
If Quelea reports that it cannot find GStreamer, use the download option in
the warning or visit the [GStreamer downloads page](https://gstreamer.freedesktop.org/download/).
Install the runtime appropriate for your system and restart Quelea. Some Quelea
packages include GStreamer; check the package instructions if the warning
persists.

## VLC is not found for recording conversion

Quelea 2027.0's automatic recording conversion should be left disabled; see
the [Recordings options](Recordings_tab#automatically-convert-recordings-to-mp3-files-requires-vlc)
for the current limitations. Record to WAV, then convert a copy separately if
you need MP3.

## I cannot select Output 2 although the projector is connected

First of all, check that you see anything from the computer on the 
projector. With Quelea you have to use what usually is called 
_Extended Desktop_, which means that the desktop becomes wider, 
stretching from your computer and onto your projector, allowing 
you to drag a window past the edge of one screen an onto the next. 
If you see the same things on both screens, the screen is _cloned_ 
and not extended. In that case, that is probably the problem and you 
need to change the graphics settings of your computer for that 
(often there is a keyboard shortcut for this, accessible with help of 
the _fn_ button, or _windows key + p_). If you do not see anything on 
your projector, it is probably that the computer is set to only use the 
local screen and you change that setting the same way as above. 

## I cannot play YouTube videos

Quelea's add menu does not offer a YouTube item. You can try an embeddable
video URL using [Add website](Displaying_a_website), but playback depends on
the site and its embedding restrictions. Test the exact video and setup
before the service. A locally stored video can be added as multimedia.

## Recordings does not work

Check that a recording folder is set in [Recordings options](Recordings_tab),
that an audio input is connected and selected in your operating system, and
that the application has microphone permission. On macOS, check **System
Settings → Privacy & Security → Microphone** for Quelea or the application
used to launch it. If recording still fails, share your operating system,
installation type and [debug log](Debug_log) in a forum post or
[issue](https://github.com/quelea-projection/Quelea/issues).

-----



[← Previous chapter - Shortcuts and other things that are good to
know](Shortcuts_and_other_things_that_are_good_to_know "Shortcuts and other things that are good to know")
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; [Chapter 7 - FAQ (Frequently Asked Questions) →](FAQ_(Frequently_Asked_Questions) "FAQ (Frequently Asked Questions)")

---
