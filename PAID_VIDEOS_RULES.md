# قواعد Realtime Database للفيديوهات المدفوعة (طلب بموافقة + أكواد)

ضيف الأجزاء دي جوه `"rules": { ... }` في Firebase Console ← Realtime Database ← Rules، جنب `appData` الموجود (من غير ما تمسح حاجة).
لازم `".read"` على مستوى الجذر (root) يكون مش `true`، وإلا لينكات الفيديو والأكواد هتفضل مكشوفة.

الأدمن = `y01878309@gmail.com` أو أي إيميل في `appData/coAdmins`.

```json
"paid": {
  "$vid": {
    ".read": "auth != null && (root.child('unlocks').child(auth.uid).child($vid).exists() || auth.token.email === 'y01878309@gmail.com' || root.child('appData/coAdmins').child(auth.token.email.replace('.', '_')).exists())",
    ".write": "auth != null && (auth.token.email === 'y01878309@gmail.com' || root.child('appData/coAdmins').child(auth.token.email.replace('.', '_')).exists())"
  }
},
"unlocks": {
  "$uid": {
    ".read": "auth != null && auth.uid === $uid",
    ".write": "auth != null && (auth.token.email === 'y01878309@gmail.com' || root.child('appData/coAdmins').child(auth.token.email.replace('.', '_')).exists())",
    "$vid": {
      ".write": "auth != null && auth.uid === $uid && !data.exists() && newData.child('code').isString() && root.child('videoCodes').child(newData.child('code').val()).child('vid').val() === $vid && root.child('videoCodes').child(newData.child('code').val()).child('email').val() === auth.token.email && !root.child('videoCodes').child(newData.child('code').val()).child('used').exists()"
    }
  }
},
"videoCodes": {
  ".read": "auth != null && (auth.token.email === 'y01878309@gmail.com' || root.child('appData/coAdmins').child(auth.token.email.replace('.', '_')).exists())",
  "$code": {
    ".write": "auth != null && (auth.token.email === 'y01878309@gmail.com' || root.child('appData/coAdmins').child(auth.token.email.replace('.', '_')).exists())",
    "used": {
      ".write": "auth != null && !data.exists() && newData.val() === auth.uid && root.child('videoCodes').child($code).child('email').val() === auth.token.email"
    }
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

## إزاي الأكواد بتشتغل
- كود من 10 حروف وأرقام، **لكل طالب ولكل فيديو**، مربوط بإيميل الطالب، ويتستخدم مرة واحدة.
- الأدمن ينشئه من لوحة الأدمن ← «🔑 أكواد فتح الفيديوهات» ويبعته بالواتساب أو ينسخه.
- الطالب يدوس «🔑 عندي كود» تحت الفيديو ويكتب الكود. التحقق بيتم في القواعد فوق، مش في المتصفح.
