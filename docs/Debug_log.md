# Locating the debug log

You've probably been sent here because you've been asked to locate your
debug log, probably to send to the developers so they can (hopefully\!)
work out what's causing a problem that you're having.

The file name is **quelea-debuglog.txt**. Note that when sending the
debug log, it's important to start Quelea, reproduce the problem that
you're having, close Quelea and *then* locate and send the debug log -
it gets refreshed each time you launch Quelea, so if you launch it,
don't reproduce the problem then send us the log, we won't be able to
tell much\!

Open **Help → About** to see the actual debug log location; you can click the
path to open it when your desktop supports this. The location depends on the
installation. For a standard installation it is generally in the `.quelea`
folder inside your user home.

## Windows

In Windows, it should be in this path:

C:\\users\\USERNAME\\.quelea\\

## Linux

In Ubuntu, it is located in:

/home/USERNAME/.quelea

Other distributions using a standard installation should be similar. Snap
uses its own application data directory, so check **Help → About** for the
actual path instead of assuming it is under `~/.quelea`.

## MacOS

It should be located in:

/Users/USERNAME/.quelea

You can hit "cmd+shift+g" in finder (go to location), then paste this
path in (replacing USERNAME with your username), and you should be able
to see the debug log there.

Alternatively, open a terminal prompt and type:

`open` `~/.quelea`

---
