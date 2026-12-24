// 京东开屏拦截：functionId 在请求体里时，URL 重写匹配不到，这里按请求体判断
const body = (typeof $request !== "undefined" && $request.body) ? String($request.body) : "";
const url = (typeof $request !== "undefined" && $request.url) ? String($request.url) : "";
if (/functionId[=%22']*[:=][=%22']*start\b/.test(body) || /functionId=start\b/.test(url)) {
  $done({ response: { status: 200, headers: { "Content-Type": "application/json" }, body: "{}" } });
} else {
  $done({});
}
