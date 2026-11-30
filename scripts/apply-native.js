// Adds Memento's Android parts (widget, quick-settings tile, icon shortcut, Share, icons)
// to the project that "npx cap add android" just generated.
const fs = require('fs');
const path = require('path');

const main = path.join('android', 'app', 'src', 'main');
if (!fs.existsSync(main)) { console.error('Pasta android não encontrada. Rode "npx cap add android" antes.'); process.exit(1); }

// 1) Java sources and resources
fs.cpSync(path.join('native', 'java'), path.join(main, 'java'), { recursive: true, force: true });
fs.cpSync(path.join('native', 'res'), path.join(main, 'res'), { recursive: true, force: true });

// 1b) Chave de assinatura fixa: assim cada APK novo instala por cima do antigo (sem desinstalar).
const ks = path.join('native', 'memento-debug.keystore');
const gradleFile = path.join('android', 'app', 'build.gradle');
if (fs.existsSync(ks) && fs.existsSync(gradleFile)) {
  fs.copyFileSync(ks, path.join('android', 'app', 'memento-debug.keystore'));
  let g = fs.readFileSync(gradleFile, 'utf8');
  if (!g.includes('memento-debug.keystore')) {
    if (!/^android\s*\{/m.test(g)) { console.error('build.gradle inesperado: bloco android { nao encontrado'); process.exit(1); }
    g = g.replace(/^android\s*\{/m, () => `android {
    signingConfigs {
        debug {
            storeFile file('memento-debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }`);
    fs.writeFileSync(gradleFile, g);
  }
}

// 2) AndroidManifest.xml
const mf = path.join(main, 'AndroidManifest.xml');
let x = fs.readFileSync(mf, 'utf8');
function must(cond, msg) { if (!cond) { console.error('AndroidManifest inesperado: ' + msg); process.exit(1); } }
must(x.includes('</activity>') && x.includes('</application>'), 'faltam </activity> ou </application>');
must(x.includes('.MainActivity'), 'MainActivity não encontrada');

const activityExtras = `
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <data android:scheme="memento" android:host="add" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.SEND" />
                <category android:name="android.intent.category.DEFAULT" />
                <data android:mimeType="text/plain" />
            </intent-filter>
            <meta-data android:name="android.app.shortcuts" android:resource="@xml/shortcuts" />
        `;
const appExtras = `
        <receiver android:name=".QuickNoteWidget" android:exported="true" android:label="@string/widget_label">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
            </intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/quick_note_widget_info" />
        </receiver>

        <service android:name=".QuickNoteTile" android:exported="true" android:label="@string/tile_label"
            android:icon="@drawable/ic_tile_focus" android:permission="android.permission.BIND_QUICK_SETTINGS_TILE">
            <intent-filter>
                <action android:name="android.service.quicksettings.action.QS_TILE" />
            </intent-filter>
        </service>
    `;
if (!x.includes('POST_NOTIFICATIONS')) x = x.replace('</manifest>', '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n</manifest>');
if (!x.includes('USE_EXACT_ALARM')) x = x.replace('</manifest>', '    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />\n    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" android:maxSdkVersion="32" />\n    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>');
if (!x.includes('.WakeReceiver')) x = x.replace('</application>', '        <receiver android:name=".WakeReceiver" android:exported="false" />\n    </application>');
if (!x.includes('RECEIVE_BOOT_COMPLETED')) x = x.replace('</manifest>', '    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />\n</manifest>');
if (!x.includes('.FocusNoteActivity')) x = x.replace('</application>', `        <activity android:name=".FocusNoteActivity" android:exported="false" android:theme="@style/MementoDialog"
            android:taskAffinity="" android:excludeFromRecents="true" android:windowSoftInputMode="stateAlwaysVisible|adjustResize" />
        <receiver android:name=".FocusNoteReceiver" android:exported="false" />
        <receiver android:name=".BootReceiver" android:exported="false">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
            </intent-filter>
        </receiver>
        <service android:name=".WakeTile" android:exported="true" android:label="@string/tile_wake_label"
            android:icon="@drawable/ic_tile_wake" android:permission="android.permission.BIND_QUICK_SETTINGS_TILE">
            <intent-filter>
                <action android:name="android.service.quicksettings.action.QS_TILE" />
            </intent-filter>
        </service>
    </application>`);
if (!x.includes('memento_quick_marker')) {
  x = x.replace('</activity>', activityExtras + '</activity>');
  x = x.replace('</application>', appExtras + '</application>');
  x = x.replace('<application', '<!-- memento_quick_marker -->\n    <application');
}
if (!/launchMode="singleTask"/.test(x)) x = x.replace('android:name=".MainActivity"', 'android:name=".MainActivity" android:launchMode="singleTask"');
fs.writeFileSync(mf, x);
console.log('Parte nativa do Memento aplicada.');
