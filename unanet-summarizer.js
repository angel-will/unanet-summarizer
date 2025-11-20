
/*
    NOTE: This file is now deprecated in favor of a fully self-contained bookmarklet.

    The new bookmarklet has all code inline with no external dependencies, which:
    - Eliminates Content-Security-Policy (CSP) issues
    - Requires no network requests
    - Works immediately on any Unanet page

    This file remains for backwards compatibility with old bookmarks.
    Users with old bookmarks should update to the new version from the README.

    For backwards compatibility, this file still redirects to the Azure blob storage version.
*/

window.summarizeUnanetTime = (function() {
    const REDIRECT_URL = 'https://unanetsummarizer.blob.core.windows.net/unanet-summarizer/unanet-summarizer-release.js';

    var onload = function () {
        window.summarizeUnanetTimeForReal();
    };

    return function() {
        if (!window.summarizeUnanetTimeForReal) {
            // Show deprecation notice
            console.warn('⚠️  You are using an old version of the Unanet Summarizer bookmarklet.');
            console.warn('📢 Please update to the new self-contained version from: https://github.com/excellalabs/unanet-summarizer');
            console.warn('✅ The new version works better and has no CSP issues!');

            // Fetch the script content and inject it inline to bypass CSP restrictions
            fetch(REDIRECT_URL)
                .then(function(response) {
                    if (!response.ok) {
                        throw new Error('Failed to fetch script: ' + response.statusText);
                    }
                    return response.text();
                })
                .then(function(scriptContent) {
                    var s = document.createElement('script');
                    s.textContent = scriptContent;
                    document.body.appendChild(s);
                    onload();
                })
                .catch(function(error) {
                    console.error('Unanet Summarizer: Failed to load script', error);
                    alert('Failed to load Unanet Summarizer. Please update to the new self-contained bookmarklet from the GitHub README.');
                });
        } else {
            onload();
        }
    };
})();
