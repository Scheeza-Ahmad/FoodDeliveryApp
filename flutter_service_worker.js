'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "0a9ff32c37addc3f7b7abfe7aee73cba",
"assets/AssetManifest.bin.json": "4b522b0bfc3cd2e5ad59426087c19874",
"assets/AssetManifest.json": "ab1b80174e1094777de4246c4ea95316",
"assets/assets/animations/delivery.json": "fbc01aaaa9fe88afaa9c3dc8538e5349",
"assets/assets/animations/Sucesso.json": "ae10fb8816d5d16f2b1719797875b202",
"assets/assets/icons/icon.png": "579ec0505676b1a3b2970ec6297d1589",
"assets/assets/images/afghani.png": "0f6a97eb3c9b1f1fa28cf0cdb5eb4286",
"assets/assets/images/alferado.png": "8a264a907cbd189ad5ea0b72562510e4",
"assets/assets/images/apple.png": "b86a46dc86be8e7bc64b818c663d937d",
"assets/assets/images/blackberry.png": "c41af3513c359fad65890f0bd70df477",
"assets/assets/images/blueberrypancake.png": "e481abe77034d958858728dc5fbc709f",
"assets/assets/images/burger.png": "01540e1bca8c0980a53688e9deba2295",
"assets/assets/images/butterchicken.png": "64d6f800c2167f459844d349803ee4d9",
"assets/assets/images/cappuccino.png": "8e7fa19c579f9c6f253fde1a98f1208c",
"assets/assets/images/card.jpg": "fd4199fa77d3345cbb92c9eb7214892e",
"assets/assets/images/cart.png": "4873ce5c61755a38a4f21fe2a58d5369",
"assets/assets/images/cash.png": "ed21678d740a777ee759b2c456d2ebb4",
"assets/assets/images/cheesepasta.png": "8855052dcf7902442268310adc68fc93",
"assets/assets/images/cheesesandwich.png": "9fa72f43f6bec4f1d8f765e07fe43762",
"assets/assets/images/cherry.png": "d48740db10671660ac3916d33a686ce8",
"assets/assets/images/chicken.png": "0c1b9c20daf55ce910463187cc32b199",
"assets/assets/images/chickensandwich.png": "6a2a9e9d55b633024c61fd64dba6483c",
"assets/assets/images/chinease.png": "9ad536368427a74bafe0880b6ce4212e",
"assets/assets/images/chips.png": "0cd1d8fc02f52d4d4fe68e9f0e6337b8",
"assets/assets/images/choclate.png": "4b45d3dbaab0c45ef8892c2e8c0ecc0d",
"assets/assets/images/combo.png": "48b1ebcd8f41de0afbe6646a2fe9127e",
"assets/assets/images/conf.png": "c3bc76d03d0888aa514d0a4e4596fb75",
"assets/assets/images/confirmed.png": "854656ffad033d7e57bb9577631035d7",
"assets/assets/images/congrat.jpg": "23471dc7d1b3b2d56894a135707d9749",
"assets/assets/images/continental.png": "9d79bcb85fad37c9114f288e28825fd9",
"assets/assets/images/cupcake.png": "6aa7f61e8ee7f57c59753839b34c0df4",
"assets/assets/images/desi.png": "71b9b7d8870c7939f851dc512e446dbe",
"assets/assets/images/dispatched.png": "b29300516933207b9363a19d603ce608",
"assets/assets/images/eggsandwich.png": "0718bd8027a33393a8724ea91aa3b550",
"assets/assets/images/facebook.png": "b1236f76b74216605cd6080d7b55897b",
"assets/assets/images/first.png": "7b1930d8c6c696eca65e738c531d8085",
"assets/assets/images/food.png": "3f3c150a37e2a94535f7ced18bb2f739",
"assets/assets/images/greensoup.png": "f42ff978b779507c771cf440998c3c6b",
"assets/assets/images/haleem.png": "ef644f201e7b07050aa4cc9143420965",
"assets/assets/images/hamburger.png": "a188f8c2e5008fb277ed6ee833bd7182",
"assets/assets/images/hotdog.png": "852391bc78035aef41aa1000670364b8",
"assets/assets/images/jazzcash.png": "edd1465a2df97e17afbd7b9f14f4b907",
"assets/assets/images/korean.png": "0e79d50803030f8dcd2bd351d3d744c4",
"assets/assets/images/l.png": "fdfccbddc28c6751c43511cc4ec39349",
"assets/assets/images/latte.png": "505ea9e88bbdd228db7372b9fef68ac6",
"assets/assets/images/layers.png": "bad5dff0b4dc1c0cbab4b2a5b856d869",
"assets/assets/images/loaded.png": "129d8bb2ab43390c50fa852f2c951da7",
"assets/assets/images/logo.jpg": "866b050c063183327e3a76e95de51d83",
"assets/assets/images/masala.png": "66d53391d2ebfb1552640891442ef2e0",
"assets/assets/images/mastercard.png": "4756b36c1d9b19647ddfa2dbf893a165",
"assets/assets/images/menu.png": "1f5ea896fa31d497a3630773440ffc02",
"assets/assets/images/mixedsandwich.png": "43aea1d8c1b2f51194c502b0d9d4b5eb",
"assets/assets/images/nayapay.png": "3f6a23cb6d0371d32d7d114345715825",
"assets/assets/images/noodlessoup.png": "de1612880e3912744e4edaf5fdb7eb68",
"assets/assets/images/packed.png": "641c7c0ff5932dc695babba3d71f2d20",
"assets/assets/images/pancake.png": "6ed6d5b402502cc579854b1c1fe66469",
"assets/assets/images/pizza.png": "ef64f03aa267a677babde02c1f1e9bcf",
"assets/assets/images/r1.png": "70e5b8a18d16af867adf542f93668d1e",
"assets/assets/images/ramen.png": "be55f8488141f8b39e18a3344003f2ac",
"assets/assets/images/rasberry.png": "b15ab1ba84b77ce7eb6b4d13550bc92f",
"assets/assets/images/received.png": "b47a66bf4d9f8da3609bf492124cd1ed",
"assets/assets/images/redsaucepasta.png": "1c7dba6b7286eef092ffed1da8c5408a",
"assets/assets/images/roast.png": "304406da880a6285b36bdfecfa336b5a",
"assets/assets/images/s1.jpg": "6cbd48ab92466bf54519533bbd2d5017",
"assets/assets/images/s2.jpg": "75303170d271d778043e06a32ae2fbba",
"assets/assets/images/s3.jpg": "34be069444ff5833f4d79e00372d0aa2",
"assets/assets/images/s4.jpg": "4d0bdf76b286a67f7baf8febf72a9695",
"assets/assets/images/sandwich.png": "f690aa8d1944ea33511b82b06d250d48",
"assets/assets/images/sandwichstop.png": "b301fb182dd42d27b7cfab9804918efe",
"assets/assets/images/saucy.png": "3e83b43fd6d74712305e4866568beb64",
"assets/assets/images/second.png": "8ed879738d4c7b871674471b23cfc485",
"assets/assets/images/seekhkabab.png": "b825158c6a6b19df854b86b576f8cac1",
"assets/assets/images/simple.png": "1d436f7d691560bd188d062abb91930a",
"assets/assets/images/soup.png": "819465d109ac6eb91bfcbad25746b4d7",
"assets/assets/images/spaghettis.png": "eedd991aa468a8832228e65cad73a54a",
"assets/assets/images/steak.png": "4ff7bedf7fcdc4fcc02aadf772a28a15",
"assets/assets/images/suchi.png": "14200ff821ba3ac85e611e4db767d382",
"assets/assets/images/tea.png": "b5c57e2d89eb855fda9e02dcde78edce",
"assets/assets/images/topping.png": "630b90110655aad327ef229d62850e67",
"assets/assets/images/twitter.png": "755dda8d697c4b2789de1aff83e1c25f",
"assets/assets/images/vegnoodles.png": "7a0ba4585f06262c0a28bab1aaaff669",
"assets/assets/images/visa.png": "b972aebb5a7fe18dad091616aa489993",
"assets/assets/images/waffle.png": "6bcdcb422a5e2122dbae8b32dced9b45",
"assets/assets/images/white.png": "4fe97e7d47c0b5adbf7a085ed9633cc7",
"assets/assets/images/whitesaucepasta.png": "09b34ad13c8132d966365b688873b4af",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "185a32f1e7e01d880f86052d2f98252a",
"assets/NOTICES": "bfd49edf62f11a8a447b7df64e3b621f",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/packages/fluttertoast/assets/toastify.js": "56e2c9cedd97f10e7e5f1cebd85d53e3",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "3ebb1b2b9b91154df52f657becb1df47",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "2a4bdda35551000387bda739c7850147",
"icons/Icon-192.png": "e07966a75809b2c329615e1b02fd533e",
"icons/Icon-512.png": "31bfbd4ce1cd31f129aebc09daef78f3",
"icons/Icon-maskable-192.png": "e07966a75809b2c329615e1b02fd533e",
"icons/Icon-maskable-512.png": "31bfbd4ce1cd31f129aebc09daef78f3",
"index.html": "881d7ccd78b73d35ca45b59be931bde2",
"/": "881d7ccd78b73d35ca45b59be931bde2",
"main.dart.js": "e8ff772712e70fc0bcc385f613a097c6",
"manifest.json": "a7255b8b9684ad45451bbf91932627de",
"version.json": "67ec5478ab9cfdf9c5ff8dc3c8e6110c"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
