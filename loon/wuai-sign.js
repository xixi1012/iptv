
const KEY = "wuai_cookie", NAME = "吾爱破解", HOST = "www.52pojie.cn", SIGN_PATH = "/plugin.php?id=dsu_paulsign:sign&operation=qiandao&infloat=1&inajax=1";
const cookie = $persistentStore.read(KEY);
if (!cookie) { $notification.post(NAME + "签到", "还没有凭证", "先在Safari登录一次" + NAME); $done(); }
else {
  const headers = { "Cookie": cookie, "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1", "Referer": "https://" + HOST + "/" };
  $httpClient.get({ url: "https://" + HOST + "/forum.php", headers }, (err, resp, data) => {
    if (err || !data) { $notification.post(NAME + "签到", "打开论坛失败", String(err || resp && resp.status)); $done(); return; }
    const m = data.match(/formhash=([0-9a-f]{8})/) || data.match(/name="formhash" value="([0-9a-f]{8})"/);
    if (!m) { $notification.post(NAME + "签到", "凭证失效了", "重新在Safari登录一次" + NAME); $done(); return; }
    const body = "formhash=" + m[1] + "&qdxq=kx&qdmode=1&todaysay=&fastreply=0";
    $httpClient.post({ url: "https://" + HOST + SIGN_PATH, headers: Object.assign({}, headers, {"Content-Type":"application/x-www-form-urlencoded"}), body }, (err2, resp2, data2) => {
      const t = String(data2 || "");
      let msg = "返回异常，手动看一下";
      if (t.includes("签到成功") || t.includes("恭喜")) msg = "签到成功";
      else if (t.includes("已经签到") || t.includes("今日已签") || t.includes("您今日已经")) msg = "今天已经签过了";
      else if (t.includes("请先登录") || t.includes("需要先登录")) msg = "凭证失效，重新登录一次";
      $notification.post(NAME + "签到", msg, "");
      $done();
    });
  });
}
