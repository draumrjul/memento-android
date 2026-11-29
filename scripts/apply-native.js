// Adds Memento's Android parts (widget, quick-settings tile, icon shortcut, Share, icons)
// to the project that "npx cap add android" just generated.
const fs = require('fs');
const path = require('path');

const main = path.join('android', 'app', 'src', 'main');
if (!fs.existsSync(main)) { console.error('Pasta android não encontrada. Rode "npx cap add android" antes.'); process.exit(1); }

// 1) Java sources and resources
fs.cpSync(path.join('native', 'java'), path.join(main, 'java'), { recursive: true, force: true });
fs.cpSync(path.join('native', 'res'), path.join(main, 'res'), { recursive: true, force: true });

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
            android:icon="@drawable/ic_tile_note" android:permission="android.permission.BIND_QUICK_SETTINGS_TILE">
            <intent-filter>
                <action android:name="android.service.quicksettings.action.QS_TILE" />
            </intent-filter>
        </service>
    `;
if (!x.includes('memento_quick_marker')) {
  x = x.replace('</activity>', activityExtras + '</activity>');
  x = x.replace('</application>', appExtras + '</application>');
  x = x.replace('<application', '<!-- memento_quick_marker -->\n    <application');
}
if (!/launchMode="singleTask"/.test(x)) x = x.replace('android:name=".MainActivity"', 'android:name=".MainActivity" android:launchMode="singleTask"');
fs.writeFileSync(mf, x);
console.log('Parte nativa do Memento aplicada.');
