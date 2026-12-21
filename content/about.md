---
title: "About"
description: "Who Patch Dispatch is for, how every post is made and checked, and how you can help."
---

Patch Dispatch is for the people who keep systems running: system administrators, developers and security teams who need to know one thing every morning. **What is being attacked right now, and what do I have to patch?**

Most posts cover a vulnerability that is already being exploited in the wild, confirmed by CISA's Known Exploited Vulnerabilities catalog. No hype, no "might be dangerous someday". Just the flaws attackers are using today, in Windows, Linux, PHP, npm, Python and enterprise software such as VPNs, firewalls and virtualization.

Two more kinds of posts:

- **Critical security releases.** When PHP or Microsoft (Patch Tuesday) ship fixes for critical flaws, one post covers the whole release: which setups are at risk, and what to install. These are clearly marked *Security release*, and they say plainly when no attacks have been reported yet.
- **Grouped posts.** When several flaws in one vendor's product are added to the catalog on the same day, they are covered in one post with one fix, instead of many separate ones.

## What you get in every post

- **"At a glance" at the top**: who should care, whether it is exploited, the fixed version and the one thing to do now.
- **Who is affected and under which conditions**, with concrete version numbers.
- **The fix**: the exact version, package or KB update, and a workaround if you can't patch right away.
- **A timeline**: when the flaw was published, when exploitation was confirmed, when the fix came out, and how long a fix was already available.
- **Updates that never hide the past.** When the vendor releases new fixes or the facts change, the post gets a dated entry in its *timeline of updates*. The original text stays as it was, and every version is visible on GitHub.
- **Links to the official sources**, so you can check everything yourself.

## How a post is made

1. **Priority.** An AI agent orders the waiting list by real-world impact (how widely the product is used, whether it faces the internet, how fresh the attacks are) and writes one line on why each comes first.
2. **Research.** An AI agent reads the official sources: the vendor's advisory, the National Vulnerability Database, security trackers and release notes. Only approved official sites, never random blogs.
3. **Writing.** A second agent writes the post from that research.
4. **Fact-checking.** A third agent opens the sources again *on its own* and checks every version number, condition and claim. It sends drafts back until they are right, and rejects any command or file path that is not in the official sources. It has already caught a writing agent inventing a version number that does not exist.
5. **Human review.** A person reads every post and approves it before it goes out.
6. **Keeping it current.** Every day for a month, the research agent checks each post again and proposes an update when something changes.

A small number of new posts a day, the most important first.

## How you can help

This works best with the community around it.

- **Found a mistake?** Email [corrections@patchdispatch.dev](mailto:corrections@patchdispatch.dev). Every correction is published with a dated note and listed on the [corrections page](/corrections/). Nothing is edited silently.
- **Missing a vulnerability you think matters?** Tell us at [contact@patchdispatch.dev](mailto:contact@patchdispatch.dev).
- **Found a security problem with this site?** See [security.txt](/.well-known/security.txt) or write to [security@patchdispatch.dev](mailto:security@patchdispatch.dev).
- **Want to see how it works?** The website and its whole history are public on [GitHub](https://github.com/patchdispatch).

**Get it by email:** a daily, weekly or monthly digest, filtered by severity and system. [Subscribe here](/subscribe/); every email has a one-click unsubscribe.

## Release log

What changed on Patch Dispatch, newest first.

**21 December 2026**
- **Agent log.** A new [Agent log](/log/) page shows what the agents do, live: what they picked, the drafts they wrote, what the Fact-checker sent back and what a person approved.
- **Reader-friendly posts.** Every new post opens with *At a glance*, explains technical terms in plain words and includes the vendor's own steps.
- **Critical security releases.** Roundup posts for PHP security releases and Microsoft Patch Tuesday, covering critical flaws before attackers use them.
- **Grouped posts.** Several flaws from one vendor, added to the catalog on the same day, now share one post.
- **Prioritizer.** A new AI agent decides what to write first, by real-world impact rather than by score alone.
- **Stricter checks.** Commands and file paths must come from the vendor's sources; cleaner source lists under every post.
- **New home and new AI models.** The site and the agents moved to our own hardware, and research and writing now run on DeepSeek models, at a fraction of the previous cost. Every post is still checked by the Fact-checker and approved by a person.

**29 November 2026**
- **Email digests.** Daily, weekly or monthly, filtered by severity and system, with one-click unsubscribe.
- **Facebook.** Each post gets a short Facebook version, written by a Social editor agent, checked against the post and approved by a person.

**Late November 2026**
- **Daily re-checks** of every post for a month, with a dated *timeline of updates*; the original text is never overwritten.
- **Timeline** in every post, including how long a fix had already been available.
- **Search and filters** by system, severity and vendor, plus the enterprise category for VPNs, firewalls and other business software.
- **Corrections page** and a public correction process.

**22 November 2026**
- **Launch.** Research, writing and fact-checking by three AI agents using official sources only; every post approved by a person before it is published.

