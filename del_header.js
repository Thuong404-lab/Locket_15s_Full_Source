// Shared module control: enabled=false bypasses every rewrite in this script.
(function () {
    if (typeof $argument !== "undefined") {
        var clean = typeof $argument === "string" ? $argument.trim().replace(/^["']|["']$/g, "") : "";
        var control = /^enabled=(true|false)$/i.exec(clean);
        if (!control || control[1].toLowerCase() === "false") {
            if (typeof console !== "undefined" && typeof console.log === "function") {
                console.log("[Locket v13] bypass: " + (control ? "enabled=false" : "invalid module argument"));
            }
            $done({});
            return;
        }
    }
// Author: Nguyen Tien Thuong
const version = 'V1.0.6';

function setHeaderValue(e, a, d) {
    var r = a.toLowerCase();
    var matches = Object.keys(e).filter(function (key) {
        return key.toLowerCase() === r;
    });
    var name = matches.length ? matches[0] : a;
    matches.forEach(function (key) { delete e[key]; });
    e[name] = d;
}

if (
    typeof $request !== "undefined" &&
    $request &&
    typeof $request.url === "string" &&
    /\/subscribers\/[^/?]+\/(?:offerings|attributes|adservices_attribution|aliases)(?:\?|$)/i.test($request.url)
) {
    $done({});
    return;
}

var modifiedHeaders = Object.assign({}, ($request && $request.headers) || {});

// Strip conditional caching, ETag, and spoofed CDN/IP headers so RevenueCat
// returns 200 OK with full payload without triggering Cloudflare/WAF rejection.
Object.keys(modifiedHeaders).forEach(function (key) {
    var lower = key.toLowerCase();
    if (
        lower === "if-none-match" ||
        lower === "if-modified-since" ||
        lower === "x-revenuecat-etag" ||
        lower === "x-forwarded-for" ||
        lower === "cf-connecting-ip" ||
        lower === "true-client-ip" ||
        lower === "fastly-client-ip" ||
        lower === "x-real-ip" ||
        lower === "cf-ipcountry"
    ) {
        delete modifiedHeaders[key];
    }
});

setHeaderValue(modifiedHeaders, "Accept-Encoding", "identity");

$done({ headers: modifiedHeaders });

})();
