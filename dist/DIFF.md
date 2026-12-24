# Upstream uBlock Origin 1.78.2

```
  resolved gorhill/uBlock@1.78.2 -> 6e0acf8de00de87d8982f14ae58a4fdcab258b19
  download src/js/resources/scriptlets.js
  download src/js/resources/abort-current-script.js
  download src/js/resources/utils.js
  download src/js/resources/base.js
  download src/js/resources/safe-self.js
  download src/js/resources/run-at.js
  download src/js/resources/attribute.js
  download src/js/resources/create-html.js
  download src/js/resources/href-sanitizer.js
  download src/js/urlskip.js
  download src/js/resources/json-edit.js
  download src/js/resources/shared.js
  download src/js/arglist-parser.js
  download src/js/jsonpath.js
  download src/js/resources/proxy-apply.js
  download src/js/resources/json-prune.js
  download src/js/resources/object-prune.js
  download src/js/resources/stack-trace.js
  download src/js/resources/noeval.js
  download src/js/resources/prevent-addeventlistener.js
  download src/js/resources/prevent-bab.js
  download src/js/resources/prevent-clipboard-write.js
  download src/js/resources/prevent-dialog.js
  download src/js/resources/prevent-fetch.js
  download src/js/resources/prevent-innerHTML.js
  download src/js/resources/prevent-navigation.js
  download src/js/resources/prevent-settimeout.js
  download src/js/resources/replace-argument.js
  download src/js/resources/parse-replace.js
  download src/js/resources/set-constant.js
  download src/js/resources/spoof-css.js
  download src/js/resources/vod.js
  download src/js/resources/prevent-xhr.js
  download src/js/resources/cookie.js
  download src/js/resources/localstorage.js
  download src/js/redirect-resources.js
  download src/web_accessible_resources/1x1.gif
  download src/web_accessible_resources/2x2.png
  download src/web_accessible_resources/3x2.png
  download src/web_accessible_resources/32x32.png
  download src/web_accessible_resources/amazon_ads.js
  download src/web_accessible_resources/amazon_apstag.js
  download src/web_accessible_resources/ampproject_v0.js
  download src/web_accessible_resources/adthrive_abd.js
  download src/web_accessible_resources/chartbeat.js
  download src/web_accessible_resources/doubleclick_instream_ad_status.js
  download src/web_accessible_resources/empty
  download src/web_accessible_resources/fingerprint2.js
  download src/web_accessible_resources/fingerprint3.js
  download src/web_accessible_resources/freestar_pubfig.js
  download src/web_accessible_resources/fundingchoices-reject.js
  download src/web_accessible_resources/google-analytics_analytics.js
  download src/web_accessible_resources/google-analytics_cx_api.js
  download src/web_accessible_resources/google-analytics_ga.js
  download src/web_accessible_resources/google-analytics_inpage_linkid.js
  download src/web_accessible_resources/google-ima.js
  download src/web_accessible_resources/google-ima-dai.js
  download src/web_accessible_resources/googlesyndication_adsbygoogle.js
  download src/web_accessible_resources/googletagservices_gpt.js
  download src/web_accessible_resources/hd-main.js
  download src/web_accessible_resources/nitropay_ads.js
  download src/web_accessible_resources/nobab2.js
  download src/web_accessible_resources/noeval.js
  download src/web_accessible_resources/noeval-silent.js
  download src/web_accessible_resources/nofab.js
  download src/web_accessible_resources/noop-0.1s.mp3
  download src/web_accessible_resources/noop-0.5s.mp3
  download src/web_accessible_resources/noop-1s.mp4
  download src/web_accessible_resources/noop.css
  download src/web_accessible_resources/noop.html
  download src/web_accessible_resources/noop.js
  download src/web_accessible_resources/noop.json
  download src/web_accessible_resources/noop.txt
  download src/web_accessible_resources/noop-vast2.xml
  download src/web_accessible_resources/noop-vast3.xml
  download src/web_accessible_resources/noop-vast4.xml
  download src/web_accessible_resources/noop-vmap1.xml
  download src/web_accessible_resources/optimizely.js
  download src/web_accessible_resources/outbrain-widget.js
  download src/web_accessible_resources/piano-analytics.js
  download src/web_accessible_resources/popads.js
  download src/web_accessible_resources/popads-dummy.js
  download src/web_accessible_resources/prebid-ads.js
  download src/web_accessible_resources/scorecardresearch_beacon.js
  download src/web_accessible_resources/sensors-analytics.js
  download src/web_accessible_resources/transcend-reject.js
  download LICENSE.txt
readable view: 206 files in out/readable
changed:
  upstream: 1.75.0 (21f0e686506b) -> 1.78.2 (6e0acf8de00d)
  resources: 205 (was 198)
  added (7): edit-inbound-element.fn, freestar_pubfig.js, fundingchoices-reject.js, optimizely.js, transcend-reject.js, trusted-edit-inbound-element.js, zee-media-video.js
  changed (15): edit-inbound-object.fn, generate-content.fn, googlesyndication_adsbygoogle.js, googletagservices_gpt.js, json-edit.fn, jsonl-edit-fetch-response.fn, jsonl-edit-xhr-response.fn, jsonl-edit.fn, jsonpath.fn, m3u-prune.js, prevent-clipboard-write.js, safe-self.fn, trap-property-access.fn, trusted-prevent-dom-bypass.js, trusted-replace-argument.js
  source files added (4): src/web_accessible_resources/freestar_pubfig.js, src/web_accessible_resources/fundingchoices-reject.js, src/web_accessible_resources/optimizely.js, src/web_accessible_resources/transcend-reject.js
  source files changed (10): src/js/jsonpath.js, src/js/redirect-resources.js, src/js/resources/json-edit.js, src/js/resources/prevent-clipboard-write.js, src/js/resources/replace-argument.js, src/js/resources/safe-self.js, src/js/resources/scriptlets.js, src/js/resources/utils.js, src/web_accessible_resources/googlesyndication_adsbygoogle.js, src/web_accessible_resources/googletagservices_gpt.js
wrote /home/runner/work/ubo-adblock-resources/ubo-adblock-resources/out/ubo-resources.json (539285 bytes, 205 resources: 100 scriptlets, 55 helpers, 50 redirects) and ubo-resources.meta.json
warning: proxy-apply-config.js mentions the function of proxy-apply.fn but does not (transitively) depend on it

file: out/ubo-resources.json
elements: 205 parsed, 205 accepted by the resource storage, 0 rejected
by kind: {"application/javascript": 34, "application/json": 1, "audio/mp3": 2, "fn/javascript": 55, "image/gif": 1, "image/png": 3, "template": 100, "text/css": 1, "text/html": 1, "text/plain": 2, "text/xml": 4, "video/mp4": 1}; aliases: 81; with permission: 35
rule permission mask: 0b11
scriptlet idents (names + aliases) checked through the engine: 141 ok of 141
redirect idents (names + aliases) checked through the engine: 90 ok of 90
RESULT: OK
```
