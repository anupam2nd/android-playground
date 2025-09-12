// import { useMemo, useRef } from 'react';
// import View from 'react-native';
// import WebView from 'react-native-webview';

// function LeafletMap({ lat = 22.5726, lng = 88.3639, zoom = 13 }) {
//   const webRef = useRef(null);

//   const html = useMemo(
//     () => `<!doctype html>
// <html>
// <head>
//   <meta charset="utf-8"/>
//   <meta name="viewport" content="initial-scale=1, width=device-width, user-scalable=no"/>
//   <link
//     rel="stylesheet"
//     href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
//     integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
//     crossorigin=""
//   />
//   <style>
//     html, body, #map { height: 100%; margin: 0; }
//     .attr {
//       position: absolute; right: 8px; bottom: 8px;
//       background: rgba(255,255,255,0.9); padding: 4px 6px; border-radius: 6px;
//       font: 12px system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
//     }
//   </style>
// </head>
// <body>
//   <div id="map"></div>
//   <div class="attr">© OpenStreetMap contributors</div>

//   <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
//     integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
//     crossorigin=""></script>
//   <script>
//     const map = L.map('map', { zoomControl: true }).setView([${lat}, ${lng}], ${zoom});

//     const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
//       maxZoom: 19
//     }).addTo(map);

//     L.marker([${lat}, ${lng}]).addTo(map).bindPopup('Hello Leaflet + OSM');

//     map.on('click', (e) => {
//       window.ReactNativeWebView?.postMessage(JSON.stringify({
//         type: 'map_click', lat: e.latlng.lat, lng: e.latlng.lng
//       }));
//     });

//     document.addEventListener('message', (evt) => {
//       try {
//         const msg = JSON.parse(evt.data);
//         if (msg.type === 'add_marker') {
//           L.marker([msg.lat, msg.lng]).addTo(map);
//         } else if (msg.type === 'set_view') {
//           map.setView([msg.lat, msg.lng], msg.zoom || map.getZoom());
//         }
//       } catch (err) {}
//     });
//   </script>
// </body>
// </html>`,
//     [lat, lng, zoom],
//   );

//   const onMessage = () => {
//     console.log('Leaflet says:', data);
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <WebView
//         ref={webRef}
//         originWhitelist={['*']}
//         source={{ html }}
//         onMessage={onMessage}
//         // If you ever need to call into Leaflet from RN:
//         // onLoadEnd={() => webRef.current?.postMessage(JSON.stringify({ type: 'add_marker', lat: 22.58, lng: 88.40 }))}
//       />
//     </View>
//   );
// }

// export default LeafletMap;
