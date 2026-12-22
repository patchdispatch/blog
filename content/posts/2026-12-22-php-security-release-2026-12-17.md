---
title: "PHP security release of 17 December 2026: 5 critical flaws"
date: 2026-12-22
draft: false
slug: "php-security-release-2026-12-17"
post_type: "release"
cve: "CVE-2026-151070"
cves: ["CVE-2026-151070", "CVE-2026-128988", "CVE-2026-151113", "CVE-2026-150630", "CVE-2026-150691"]
cvss: 9.3
ecosystem: "php"
exploited: false
release_published: "2026-12-17"
fix_released: "2026-12-17"
last_checked: "2026-12-22"
tags: ["php", "security-release"]
sources:
  - https://www.php.net/ChangeLog-8.php
  - https://github.com/php/php-src/security/advisories
  - https://github.com/php/php-src/security/advisories/GHSA-2pc2-jj6q-5rph
  - https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp
  - https://github.com/php/php-src/security/advisories/GHSA-6mvj-rw88-vq2q
  - https://github.com/php/php-src/security/advisories/GHSA-q3c8-9r63-7m6r
  - https://github.com/php/php-src/security/advisories/GHSA-72xx-jh52-448m
  - https://nvd.nist.gov/vuln/detail/CVE-2026-128988
  - https://nvd.nist.gov/vuln/detail/CVE-2026-151113
  - https://nvd.nist.gov/vuln/detail/CVE-2026-150630
  - https://nvd.nist.gov/vuln/detail/CVE-2026-150691
  - https://nvd.nist.gov/vuln/detail/CVE-2026-151070
ai_generated: true
---

## At a glance
- **Who should care:** Everyone running PHP. Hurry if you run PHP as an Apache module (mod_php), use the gb18030 or a legacy multibyte charset, or have OPcache JIT enabled.
- **Exploited:** No attacks reported so far
- **Fixed in:** 8.2.37, 8.3.38, 8.4.29, 8.5.14, 8.6.1
- **Do this now:** Update PHP to the fixed version for your branch.

## What is going on
PHP released fixes for five critical flaws on 17 December 2026. Two break escaping and can turn request data into command or SQL injection: one in shell escaping (escapeshellcmd, escapeshellarg, and the fifth argument of mail), one in MySQL escaping when the connection uses the gb18030 charset. Two hit PHP's Apache module (mod_php) and can crash or compromise the web-server worker. One hits the OPcache JIT, enabled only when opcache.jit_buffer_size is above zero.

## Affected versions
| CVE | Score | What is affected | At risk if |
| --- | --- | --- | --- |
| CVE-2026-128988 | 9.2 | Shell escaping (escapeshellcmd, escapeshellarg, mail 5th argument) | You use a legacy multibyte locale charset (GBK, GB18030, Big5, Shift_JIS, EUC-TW) or a double-byte Windows code page, and request data reaches the escaping boundary |
| CVE-2026-151113 | 9.2 | PHP Apache module (mod_php) | You run PHP as an Apache module with a PHP-backed ErrorDocument 400 and a reachable PHP URL |
| CVE-2026-150630 | 9.2 | PHP Apache module (mod_php) | Your app runs PHP includes via virtual() or SSI and the included script can be aborted (fatal error, time limit, closed connection) |
| CVE-2026-150691 | 9.2 | OPcache JIT shared memory | JIT is enabled (opcache.jit_buffer_size > 0) and several PHP processes share one OPcache instance |
| CVE-2026-151070 | 9.3 | MySQL escaping (mysqli_real_escape_string, PDO::quote, emulated prepared statements) | Connection charset is gb18030 and request-controlled strings are escaped or bound to PDO emulated prepared statements |

## Fix
1. On PHP 8.2, update to 8.2.37.
2. On PHP 8.3, update to 8.3.38.
3. On PHP 8.4, update to 8.4.29.
4. On PHP 8.5, update to 8.5.14.
5. On PHP 8.6, update to 8.6.1.

## If you cannot patch right away
- Set a C or UTF-8 locale for both PHP's LC_CTYPE and the shell (LANG/LC_CTYPE/LC_ALL); do not pass request input to mail's fifth argument (CVE-2026-128988).
- Replace PHP-backed ErrorDocument handlers with Apache's built-in or static responses; moving to PHP-FPM removes the affected path (CVE-2026-151113, CVE-2026-150630).
- Disable the JIT (opcache.jit=disable or opcache.jit_buffer_size=0) and restart PHP (CVE-2026-150691).
- Use utf8mb4, server-side prepared statements (mysqli_prepare, PDO::ATTR_EMULATE_PREPARES=false), or reject invalid gb18030 input with mb_check_encoding (CVE-2026-151070).

## Also in this release
This release also fixes 3 high and 7 medium issues. No end-of-support date is stated.
