// 京东开屏拦截：functionId 在请求体里时按请求体判断
const body = (typeof $request !== "undefined" && $request.body) ? String($request.body) : "";
const url = (typeof $request !== "undefined" && $request.url) ? String($request.url) : "";
const m = body.match(/functionId[=%22']*[:=][=%22']*([A-Za-z0-9_]+)/) || url.match(/functionId=([A-Za-z0-9_]+)/);
const fid = m ? m[1] : "";
console.log("JD functionId=" + fid);
if (fid === "start" || fid === "welcomeHome") {
  $done({ response: { status: 200, headers: { "Content-Type": "application/json" }, body: "{}" } });
} else {
  $done({});
}
