<?php

use Valet\Drivers\ValetDriver;

/**
 * Laravel Herd driver for this Vite + React site.
 *
 * Herd normally serves the public/ folder (Laravel convention). In a Vite project
 * public/ only holds static assets; the finished site is built into dist/ by
 * `npm run build`. This driver makes http://portfolio.test serve dist/ instead.
 */
class LocalValetDriver extends ValetDriver
{
    public function serves(string $sitePath, string $siteName, string $uri): bool
    {
        return is_file($sitePath.'/vite.config.js');
    }

    public function isStaticFile(string $sitePath, string $siteName, string $uri)/*: string|false */
    {
        $path = $sitePath.'/dist/'.ltrim(rawurldecode($uri), '/');

        if ($this->isActualFile($path)) {
            return $path;
        }

        // /bedankt/ and /privacy/ → their index.html
        if (is_file(rtrim($path, '/').'/index.html')) {
            return rtrim($path, '/').'/index.html';
        }

        return false;
    }

    public function frontControllerPath(string $sitePath, string $siteName, string $uri): ?string
    {
        $dist = $sitePath.'/dist';

        if (! is_file($dist.'/index.html')) {
            http_response_code(503);
            header('Content-Type: text/plain; charset=utf-8');
            echo "dist/ is missing. Run `npm run build` in {$sitePath} first.";
            exit;
        }

        if (rtrim($uri, '/') === '') {
            return $dist.'/index.html';
        }

        // anything else that is not a real file: the site's own 404 page
        http_response_code(404);

        return $dist.'/404.html';
    }
}
