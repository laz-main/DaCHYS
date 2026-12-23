package com.laz.dachys

import android.app.AlertDialog
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

class MainActivity : ComponentActivity() {
    private val api = "https://api.github.com/repos/YOUR_USERNAME/DaCHYS/releases/latest"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val web = WebView(this)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true   // keeps localStorage saves
        web.webViewClient = WebViewClient()
        web.fitsSystemWindows = true
        setContentView(web)
        web.loadUrl("file:///android_asset/index.html")

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (web.canGoBack()) web.goBack() else finish()
            }
        })

        checkForUpdate()
    }

    private fun checkForUpdate() = thread {
        try {
            val conn = URL(api).openConnection() as HttpURLConnection
            conn.connectTimeout = 5000
            conn.readTimeout = 5000
            val json = JSONObject(conn.inputStream.bufferedReader().use { it.readText() })
            val latest = json.getString("tag_name").removePrefix("v")
            val page = json.getString("html_url")
            val current = packageManager.getPackageInfo(packageName, 0).versionName ?: "0"

            if (isNewer(latest, current)) runOnUiThread {
                if (!isFinishing) AlertDialog.Builder(this)
                    .setTitle("Update available")
                    .setMessage("Version $latest is out.")
                    .setPositiveButton("Download") { _, _ ->
                        startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(page)))
                    }
                    .setNegativeButton("Later", null)
                    .show()
            }
        } catch (e: Exception) {
            // Offline or no release yet: just keep playing
        }
    }

    private fun isNewer(latest: String, current: String): Boolean {
        val a = latest.split(".").map { it.toIntOrNull() ?: 0 }
        val b = current.split(".").map { it.toIntOrNull() ?: 0 }
        for (i in 0 until maxOf(a.size, b.size)) {
            val x = a.getOrElse(i) { 0 }
            val y = b.getOrElse(i) { 0 }
            if (x != y) return x > y
        }
        return false
    }
}