# R10 runtime and dependencies

Windows x64. Node v26.13.0 and npm 11.20.0 were available. PHP and Composer were not on PATH. The backend lockfile specifies Laravel v12.77.0 and PHPUnit 11.5.58, with PHP ^8.2. The lockfile takes precedence over any earlier Laravel 13 description.

## Local installation

PHP 8.4.29 NTS x64 VS17 was downloaded from the official PHP Windows archive and extracted into `prototype/.r10-tools/php`. Source: https://downloads.php.net/~windows/releases/archives/php-8.4.29-nts-Win32-vs17-x64.zip . Local SHA-256 `ED349675F2A8D34DD19867285465EE594E24157C4969C1FE7538366892F0EAA6`. An independently published checksum was unavailable in the attempted archive lookups, so this hash records the downloaded artifact only.

Composer 2.8.12 was downloaded from https://getcomposer.org/download/2.8.12/composer.phar . SHA-256 `F446EA719708BB85FCBF4EF18DEF5D0515F1F9B4D703F6D820C9C1656E10A2F2` matched the vendor's adjacent .sha256sum. Both downloads used HTTPS. No global installation, host configuration changes or security-control changes were made. Local binaries are excluded by the tools directory's .gitignore.

Installation procedure from the repository root was to download the two artifacts from those URLs, extract the PHP ZIP to the local PHP directory, and compare SHA-256 using Get-FileHash. No Composer install or application scripts were needed because the vendor directory already existed. No lockfile was changed.

## Reproduction on Windows

From `prototype/backend`, set `$php` to the absolute path of `prototype/.r10-tools/php/php.exe` and `$ext` to the absolute path of its `ext` directory. Use:

```powershell
& $php -n -d "extension_dir=$ext" -d extension=mbstring -d extension=openssl -d extension=fileinfo -d extension=curl vendor/bin/phpunit --no-configuration --bootstrap vendor/autoload.php --do-not-cache-result tests/Unit
& $php -n -d "extension_dir=$ext" -d extension=mbstring -d extension=openssl -d extension=fileinfo -d extension=curl ../.r10-tools/composer.phar validate --no-check-publish --no-plugins --no-scripts
& $php -n -d "extension_dir=$ext" -d extension=mbstring -d extension=openssl -d extension=fileinfo -d extension=curl ../.r10-tools/composer.phar check-platform-reqs --no-plugins --no-scripts
```

PHP uses `-n` to avoid host ini settings. Extensions explicitly loaded were mbstring, openssl, fileinfo and curl. Composer platform requirements passed for the installed vendor tree. The database-free suite passed 39 tests and 130 assertions. The manifest validated. No database or application bootstrap was used. PHP file access failed inside the sandbox, so these checks ran through the approved outside-sandbox command route without requesting OS administrator privileges.

Docker engine access was unavailable to the inspection command. No image was pulled, container provisioned or existing database accessed. No Docker digest is claimed. See the [backend report](HF-MVP-023-R10-BACKEND-VERIFICATION-REPORT.md) for test scope.
