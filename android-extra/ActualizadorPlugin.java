package com.alejandrois.galaxia;

import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Descarga la versión nueva del juego y abre el instalador de Android, sin pasar por el navegador. */
@CapacitorPlugin(name = "Actualizador")
public class ActualizadorPlugin extends Plugin {

    @PluginMethod
    public void descargar(PluginCall call) {
        final String url = call.getString("url", "");
        if (url.isEmpty()) { call.reject("sin url"); return; }
        // Android 8+: la app necesita permiso para instalar actualizaciones (se pide una sola vez)
        if (Build.VERSION.SDK_INT >= 26 && !getContext().getPackageManager().canRequestPackageInstalls()) {
            try {
                Intent per = new Intent(android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getContext().getPackageName()));
                per.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(per);
            } catch (Exception ignored) { }
            JSObject o = new JSObject(); o.put("estado", "permiso"); call.resolve(o);
            return;
        }
        new Thread(() -> {
            try {
                File dir = new File(getContext().getExternalFilesDir(null), "updates");
                if (!dir.exists()) dir.mkdirs();
                File apk = new File(dir, "JuegoDeGalaxia.apk");
                if (apk.exists()) apk.delete();
                // GitHub redirige a otro servidor: seguimos los saltos a mano
                String destino = url; HttpURLConnection c = null;
                for (int i = 0; i < 6; i++) {
                    c = (HttpURLConnection) new URL(destino).openConnection();
                    c.setInstanceFollowRedirects(false);
                    c.setRequestProperty("User-Agent", "JuegoDeGalaxia");
                    c.setConnectTimeout(15000); c.setReadTimeout(30000);
                    int code = c.getResponseCode();
                    if (code >= 300 && code < 400) { destino = c.getHeaderField("Location"); c.disconnect(); continue; }
                    break;
                }
                long total = c.getContentLengthLong(), hecho = 0; int ultimo = -1;
                try (InputStream in = c.getInputStream(); FileOutputStream out = new FileOutputStream(apk)) {
                    byte[] buf = new byte[65536]; int n;
                    while ((n = in.read(buf)) > 0) {
                        out.write(buf, 0, n); hecho += n;
                        if (total > 0) { int p = (int) (hecho * 100 / total);
                            if (p != ultimo) { ultimo = p; JSObject e = new JSObject(); e.put("p", p); notifyListeners("progreso", e); } }
                    }
                }
                c.disconnect();
                Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", apk);
                Intent i = new Intent(Intent.ACTION_VIEW);
                i.setDataAndType(uri, "application/vnd.android.package-archive");
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(i);
                JSObject o = new JSObject(); o.put("estado", "instalando"); call.resolve(o);
            } catch (Exception e) {
                call.reject("No se pudo descargar: " + e.getMessage());
            }
        }).start();
    }
}
