// Service worker de Duel des Crampons (version web) : pas de cache (le jeu se met à jour à chaque ouverture),
// réception des notifications (rappels de match).
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){
  var d={};try{d=e.data?e.data.json():{}}catch(x){d={titre:'Duel des Crampons',texte:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.titre||'Duel des Crampons',{body:d.texte||'',icon:'icones/icone-192.png',badge:'icones/icone-192.png',tag:d.tag||undefined,data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',function(e){e.notification.close();var u=(e.notification.data&&e.notification.data.url)||'./';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if('focus' in l[i])return l[i].focus()}return self.clients.openWindow(u)}))});
