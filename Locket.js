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
const mapping = {
  '%E8%BD%A6%E7%A5%A8%E7%A5%A8': ['vip+watch_vip'],
  'Locket': ['Gold']
};

function rewriteRevenueCatResponse() {
  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  if (
    typeof $request !== 'undefined' &&
    $request &&
    typeof $request.url === 'string' &&
    /\/subscribers\/[^/?]+\/(?:offerings|attributes|adservices_attribution|aliases)(?:\?|$)/i.test($request.url)
  ) {
    return {};
  }

  const headers = ($request && $request.headers) || {};
  const uaKey = Object.keys(headers).find(key => key.toLowerCase() === 'user-agent');
  const ua = (uaKey && typeof headers[uaKey] === 'string' && headers[uaKey].trim() !== '') ? headers[uaKey] : 'Locket';

  const nowMs = Date.now();
  const fallbackDateIso = new Date(nowMs).toISOString().replace(/\.\d{3}Z$/, 'Z');
  const fallbackDateMs = nowMs;
  function createDefaultResponse() {
    return {
      request_date: fallbackDateIso,
      request_date_ms: fallbackDateMs,
      subscriber: {
        subscriptions: {},
        entitlements: {},
        non_subscriptions: {},
        other_purchases: {},
        management_url: null,
        original_application_version: '1.0',
        first_seen: '2024-01-01T00:00:00Z',
        last_seen: fallbackDateIso,
        original_purchase_date: '2024-01-01T00:00:00Z',
        original_app_user_id: '$RCAnonymousID:locket_gold'
      }
    };
  }

  const isQuanX = typeof $task !== 'undefined';
  const okStatus = isQuanX ? 'HTTP/1.1 200 OK' : 200;
  function isStatus304Response(resp) {
    if (!resp) return false;
    const s = resp.status;
    if (s === 304 || s === '304') return true;
    return typeof s === 'string' && /^HTTP\/\d(?:\.\d)?\s+304(?:\s|$)/i.test(s);
  }

  let obj;
  const isStatus304 = typeof $response !== 'undefined' && isStatus304Response($response);
  const isRawEmpty = typeof $response === 'undefined' || !$response.body || typeof $response.body !== 'string' || $response.body.trim() === '';

  if (isStatus304 || isRawEmpty) {
    obj = createDefaultResponse();
  } else {
    try {
      obj = JSON.parse($response.body);
    } catch (e) {
      obj = createDefaultResponse();
    }
  }

  if (!isObject(obj) || !isObject(obj.subscriber)) {
    obj = createDefaultResponse();
  }
  if (!obj.request_date) {
    obj.request_date = fallbackDateIso;
  }
  if (typeof obj.request_date_ms !== 'number') {
    obj.request_date_ms = fallbackDateMs;
  }
  if (!isObject(obj.subscriber.subscriptions)) {
    obj.subscriber.subscriptions = {};
  }
  if (!isObject(obj.subscriber.entitlements)) {
    obj.subscriber.entitlements = {};
  }
  if (!isObject(obj.subscriber.non_subscriptions)) {
    obj.subscriber.non_subscriptions = {};
  }
  if (!isObject(obj.subscriber.other_purchases)) {
    obj.subscriber.other_purchases = {};
  }
  if (!obj.subscriber.first_seen) {
    obj.subscriber.first_seen = '2024-01-01T00:00:00Z';
  }
  if (!obj.subscriber.last_seen) {
    obj.subscriber.last_seen = fallbackDateIso;
  }
  if (!obj.subscriber.original_purchase_date) {
    obj.subscriber.original_purchase_date = '2024-01-01T00:00:00Z';
  }
  if (!obj.subscriber.original_app_user_id) {
    obj.subscriber.original_app_user_id = '$RCAnonymousID:locket_gold';
  }
  if (obj.subscriber.management_url === undefined) {
    obj.subscriber.management_url = null;
  }
  if (obj.subscriber.original_application_version === undefined) {
    obj.subscriber.original_application_version = '1.0';
  }

  const locket02 = {
    is_sandbox: false,
    ownership_type: 'PURCHASED',
    billing_issues_detected_at: null,
    period_type: 'normal',
    expires_date: '2099-12-18T01:04:17Z',
    grace_period_expires_date: null,
    unsubscribe_detected_at: null,
    original_purchase_date: '2024-01-01T00:00:00Z',
    purchase_date: '2024-01-01T00:00:00Z',
    store: 'app_store',
    store_transaction_id: '2000000000000001',
    auto_resume_date: null,
    refunded_at: null
  };
  const locket01 = {
    grace_period_expires_date: null,
    purchase_date: '2024-01-01T00:00:00Z',
    product_identifier: 'com.locket02.premium.yearly',
    expires_date: '2099-12-18T01:04:17Z',
    ownership_type: 'PURCHASED',
    store: 'app_store',
    is_sandbox: false
  };
  const knownProducts = [
    'com.locket02.premium.yearly',
    'com.locket02.premium.monthly',
    'com.locket02.premium.weekly',
    'com.locket02.premium.annual',
    'com.locket02.premium.yearly.v2',
    'com.locket02.premium.monthly.v2',
    'locket_gold_yearly',
    'locket_gold_monthly',
    'locket_gold_weekly',
    'locket_gold_annual',
    'com.locket02.gold.yearly',
    'com.locket02.gold.monthly',
    'com.locket02.gold.weekly',
    'com.locket02.gold.annual',
    'com.locket02.gold.lifetime',
    'locket.gold.yearly',
    'locket.gold.monthly',
    'locket.gold.weekly',
    'locket.gold.lifetime',
    'com.locket02.premium.lifetime',
    'locket_gold_lifetime'
  ];
  knownProducts.forEach(function (pid) {
    obj.subscriber.subscriptions[pid] = Object.assign({}, locket02);
  });
  const goldEntitlements = ['Gold', 'gold', 'locket_gold', 'locketGold', 'premium', 'pro', 'VIP'];
  const match = Object.keys(mapping).find(key => ua.toLowerCase().includes(key.toLowerCase()));
  if (match) {
    const [entitlement, product] = mapping[match];
    if (product) {
      locket01.product_identifier = product;
      obj.subscriber.subscriptions[product] = locket02;
    }
    obj.subscriber.entitlements[entitlement] = locket01;
    if (match === 'Locket') {
      goldEntitlements.forEach(function (e) {
        obj.subscriber.entitlements[e] = locket01;
      });
    }
  } else {
    goldEntitlements.forEach(function (e) {
      obj.subscriber.entitlements[e] = locket01;
    });
  }
  const resHeaders = Object.assign({}, ($response && $response.headers) || {});
  let hasJsonContentType = false;
  Object.keys(resHeaders).forEach(function (key) {
    const lower = key.toLowerCase();
    if (
      lower === 'etag' ||
      lower === 'x-revenuecat-etag' ||
      lower === 'x-revenuecat-signature' ||
      lower === 'x-signature' ||
      lower === 'content-encoding' ||
      lower === 'content-length' ||
      lower === 'transfer-encoding' ||
      lower === 'cache-control' ||
      lower === 'expires' ||
      lower === 'pragma' ||
      lower === 'age'
    ) {
      delete resHeaders[key];
    } else if (lower === 'content-type') {
      if (typeof resHeaders[key] === 'string' && resHeaders[key].toLowerCase().includes('json')) {
        hasJsonContentType = true;
      } else {
        delete resHeaders[key];
      }
    }
  });
  resHeaders['cache-control'] = 'no-store';
  if (!hasJsonContentType) {
    resHeaders['content-type'] = 'application/json; charset=utf-8';
  }
  const res = {
    status: okStatus,
    headers: resHeaders,
    body: JSON.stringify(obj)
  };
  return res;
}

$done(rewriteRevenueCatResponse());

})();
