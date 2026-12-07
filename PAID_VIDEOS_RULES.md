# قواعد Realtime Database للفيديوهات المدفوعة

ضيف الأجزاء دي جوه `"rules": { ... }` في Firebase Console ← Realtime Database ← Rules، جنب `appData` الموجود (من غير ما تمسح حاجة).
لازم `".read"` على مستوى الجذر (root) يكون مش `true`، وإلا لينكات الفيديو هتفضل مكشوفة.

```json
"paid": {
  "$vid": {
    ".read": "auth != null && (root.child('unlocks').child(auth.uid).child($vid).val() === true || auth.token.email === 'y01878309@gmail.com' || root.child('appData/coAdmins').child(auth.token.email.replace('.', '_')).exists())",
    ".write": "auth != null && (auth.token.email === 'y01878309@gmail.com' || root.child('appData/coAdmins').child(auth.token.email.replace('.', '_')).exists())"
  }
},
"unlocks": {
  "$uid": {
    ".read": "auth != null && auth.uid === $uid",
    ".write": "auth != null && (auth.token.email === 'y01878309@gmail.com' || root.child('appData/coAdmins').child(auth.token.email.replace('.', '_')).exists())"
  }
},
"unlockRequests": {
  ".read": "auth != null && (auth.token.email === 'y01878309@gmail.com' || root.child('appData/coAdmins').child(auth.token.email.replace('.', '_')).exists())",
  "$rid": {
    ".read": "auth != null && data.child('uid').val() === auth.uid",
    ".write": "auth != null && (auth.token.email === 'y01878309@gmail.com' || root.child('appData/coAdmins').child(auth.token.email.replace('.', '_')).exists() || (newData.child('uid').val() === auth.uid && newData.child('status').val() === 'pending' && (!data.exists() || data.child('status').val() === 'rejected')))"
  }
}
```
