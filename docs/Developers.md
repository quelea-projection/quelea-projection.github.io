# Information for developers

Are you a developer that fancies contributing to the Quelea project?
Great\! This guide is not extensive, nor thorough, but should act as a
good starting point. If you have any further questions then please head
over to the [Quelea discussion
group](https://quelea.discourse.group/).

## Brief summary

Quelea is written in Java with a JavaFX interface. The 2027.0 source uses
Java 25 and Gradle. The [source repository](https://github.com/quelea-projection/Quelea)
includes a [setup guide](https://github.com/quelea-projection/Quelea/blob/master/docs/SETUP.md)
and [contributing guidelines](https://github.com/quelea-projection/Quelea/blob/master/CONTRIBUTING.md).
The setup guide still refers to Java 11 in places; use a Java 25 JDK for
the 2027.0 source and configure your IDE's Gradle JVM accordingly.

You are welcome to fork the project. The contributing guidelines explain
how to propose changes and recommend discussing new features and major
refactorings with the maintainers before investing in an implementation.

## Code quality requirements

Follow the current [contributing guidelines](https://github.com/quelea-projection/Quelea/blob/master/CONTRIBUTING.md).
Write clear, documented code and commit messages, use existing infrastructure
where appropriate, and keep changes focused enough to review. Discuss new
features and major refactorings before investing in an implementation.

## FAQ

### I really don't understand how to get started

Feel free to ping us over on the discussion group with problems you're
having, and we'll do our best to help. That said, if you want to work on
most aspects of Quelea you will need a reasonable grasp of Java.

### Can I have commit access?

Not right away, but if you build up a good reputation with us for
submitting good, bug free (as far as is reasonable) code, then we may
consider it. You'd definitely have to provide us with a few good merge
requests first.

### Where can I contribute to the mobile remote?

The separately maintained [Quelea Mobile Remote](https://github.com/ArvidNy/quelea-flutter-remote)
supports Android and iOS. See [Remote Control Information](Remote_Control_Information)
for information about how remotes interact with Quelea.

## This all sounds a bit draconian

Please don't take all the above as our attempt to discourage contributions. As much as we'd love to accept anyone's patches from anywhere, this just isn't practical. In fact, some years ago we accepted a couple of patches with minimal checking, but it caused all sorts of issues and took us months to properly rectify. We feel it's much better to lay down the rules / expectations first, so that people aren't disappointed later if their patches aren't accepted (or we request further work before they are.)

---
