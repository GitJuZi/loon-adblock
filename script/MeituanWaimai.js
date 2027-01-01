// 美团外卖开屏拦截：openscreen/startpicture 返回空素材，loadInfo 清空开屏字段
const url = (typeof $request !== "undefined" && $request.url) ? String($request.url) : "";
if (/\/v7\/(openscreen|startpicture)(\?|$)/.test(url)) {
  $done({
    response: {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        code: 0,
        msg: "成功",
        data: {
          startpicture: [],
          start_pictures: [],
          start_picture: JSON.stringify({ ad: [], mk: [], birthdaymk: [] })
        }
      })
    }
  });
} else if (/\/v7\/loadInfo(\?|$)/.test(url) && typeof $response !== "undefined" && $response.body) {
  try {
    const obj = JSON.parse($response.body);
    if (obj && obj.data && typeof obj.data === "object") {
      if ("startpicture" in obj.data) obj.data.startpicture = [];
      if (typeof obj.data.start_picture === "string") {
        obj.data.start_picture = JSON.stringify({ ad: [], mk: [], birthdaymk: [] });
      } else if (obj.data.start_picture && typeof obj.data.start_picture === "object") {
        obj.data.start_picture.ad = [];
        obj.data.start_picture.mk = [];
        obj.data.start_picture.birthdaymk = [];
      }
    }
    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
} else {
  $done({});
}
