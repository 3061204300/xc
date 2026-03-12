[rewrite_local]
^https:\/\/gw\.xiaocantech\.com\/rpc url script-request-header https://raw.githubusercontent.com/3061204300/xc/refs/heads/main/xc.js

[MITM]
hostname = gw.xiaocantech.com


// 抓取脚本（和gist格式完全一致）
(function(){
  let headers=$request.headers;
  let sivir=headers["x-sivir"];
  let vayne=headers["x-vayne"];
  let ashe=headers["x-ashe"];
  let nami=headers["x-nami"];
  if(sivir){$persistentStore.write(sivir,"x-sivir")}
  if(vayne){$persistentStore.write(vayne,"x-vayne")}
  if(ashe){$persistentStore.write(ashe,"x-ashe")}
  if(nami){$persistentStore.write(nami,"x-nami")}
  $done({})
})();

// 抢券脚本（自动读取调用，同格式）
(function(){
  let url="https://gw.xiaocantech.com/rpc";
  let headers={
    "x-sivir":$persistentStore.read("x-sivir"),
    "x-vayne":$persistentStore.read("x-vayne"),
    "x-ashe":$persistentStore.read("x-ashe"),
    "x-nami":$persistentStore.read("x-nami"),
    "accept-encoding":"br;q=1.0, gzip;q=0.9, deflate;q=0.8",
    "x-city":"330110",
    "servername":"SilkwormVip",
    "content-type":"application/json",
    "x-version":"3.14.3.0",
    "x-garen":"1773192898130",
    "user-agent":"XC;iOS;3.14.3",
    "x-citycode":"330110",
    "x-annie":"XC",
    "priority":"u=3, i",
    "accept":"*/*",
    "accept-language":"zh-Hans-CN;q=1.0, ja-CN;q=0.9",
    "x-teemo":"115823101",
    "x-platform":"iOS",
    "methodname":"VipRightsService.GrabExtraBrandCard"
  };
  let body="{\"type\":99,\"silk_id\":115823101}";
  let params={url:url,headers:headers,body:body,timeout:5000,alpn:"h2"};
  $httpClient.post(params,function(error,resp,data){
    if(error){console.log(error)}else{console.log(data)}
    $done()
  })
})();
