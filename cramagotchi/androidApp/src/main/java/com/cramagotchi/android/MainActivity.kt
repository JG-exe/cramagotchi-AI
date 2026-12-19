package com.cramagotchi.android

import android.annotation.SuppressLint
import android.content.res.Configuration
import android.graphics.Color
import android.os.Bundle
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.widget.FrameLayout
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.graphics.Insets
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewClientCompat
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature

internal const val APP_ORIGIN = "https://appassets.androidplatform.net"

/** The bundled file for a request path; the page itself is served at "/". */
internal fun assetPathFor(requestPath: String): String =
    requestPath.ifEmpty { "index.html" }

/** Reports the theme the page shows, now and whenever the user changes it. */
private const val THEME_REPORTER = """
(function () {
  var last = null;
  function report() {
    var root = document.documentElement;
    var theme = root && root.getAttribute('data-theme');
    if (theme && theme !== last) {
      last = theme;
      shellTheme.postMessage(theme);
    }
  }
  new MutationObserver(report).observe(document, {
    subtree: true, attributes: true, attributeFilter: ['data-theme']
  });
  report();
})();
"""

/**
 * Android shell for Cramagotchi.
 *
 * Hosts the shared Angular web app (bundled into assets at build time by the
 * :androidApp:bundleWebApp Gradle task) through WebViewAssetLoader, so the
 * Android version shares the exact same frontend as the browser and desktop
 * versions. All business logic runs through the shared-logic KMP engine,
 * which the Angular bundle itself consumes in its compiled JS form.
 */
class MainActivity : AppCompatActivity() {

    private lateinit var root: FrameLayout
    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Mounted at "/" because the page has <base href="/">.
        val assets = WebViewAssetLoader.AssetsPathHandler(this)
        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/") { path -> assets.handle(assetPathFor(path)) }
            .build()

        webView = WebView(this).apply {
            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                // Off by default, which ignores the page's viewport tag.
                useWideViewPort = true
                // The WebView enlarges text by the system font size without
                // growing the layout. Pinch zoom is there instead, as in a
                // phone browser.
                textZoom = 100
                builtInZoomControls = true
                displayZoomControls = false
            }
            webViewClient = object : WebViewClientCompat() {
                override fun shouldInterceptRequest(
                    view: WebView,
                    request: WebResourceRequest
                ): WebResourceResponse? {
                    return assetLoader.shouldInterceptRequest(request.url)
                }
            }
        }

        root = FrameLayout(this).apply { addView(webView) }
        keepClearOfSystemBars()

        val systemDark = resources.configuration.uiMode and
            Configuration.UI_MODE_NIGHT_MASK == Configuration.UI_MODE_NIGHT_YES
        showTheme(systemDark)
        followPageTheme()

        setContentView(root)
        webView.loadUrl("$APP_ORIGIN/")
    }

    override fun onDestroy() {
        // Otherwise the old page keeps running next to the new one.
        root.removeView(webView)
        webView.destroy()
        super.onDestroy()
    }

    /**
     * Pads the page away from the system bars, the cutout and the keyboard.
     * Only newer WebViews report these to CSS, so the shell does it for all.
     */
    private fun keepClearOfSystemBars() {
        val covered = WindowInsetsCompat.Type.systemBars() or
            WindowInsetsCompat.Type.displayCutout() or
            WindowInsetsCompat.Type.ime()
        ViewCompat.setOnApplyWindowInsetsListener(root) { view, insets ->
            val space = insets.getInsets(covered)
            view.setPadding(space.left, space.top, space.right, space.bottom)
            // Zero for the WebView, or the page's safe-area CSS adds it again.
            WindowInsetsCompat.Builder(insets)
                .setInsets(covered, Insets.NONE)
                .setDisplayCutout(null)
                .build()
        }
    }

    /** The user can pick a theme in the page that differs from the system's. */
    private fun followPageTheme() {
        // Older WebViews lack this; their bars keep following the system.
        if (!WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER) ||
            !WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)
        ) return

        val ownPageOnly = setOf(APP_ORIGIN)
        WebViewCompat.addWebMessageListener(
            webView, "shellTheme", ownPageOnly
        ) { _, message, _, _, _ ->
            when (message.data) {
                "dark" -> showTheme(dark = true)
                "light" -> showTheme(dark = false)
            }
        }
        WebViewCompat.addDocumentStartJavaScript(webView, THEME_REPORTER, ownPageOnly)
    }

    /** Colours everything around the page and keeps the bar icons readable. */
    private fun showTheme(dark: Boolean) {
        val darkColour = ContextCompat.getColor(this, R.color.page_dark)
        val colour = if (dark) darkColour else ContextCompat.getColor(this, R.color.page_light)
        root.setBackgroundColor(colour)
        webView.setBackgroundColor(colour)

        val clear = Color.TRANSPARENT
        // Android 7 cannot darken navigation icons, so light gets a dark bar there.
        enableEdgeToEdge(
            statusBarStyle = if (dark) SystemBarStyle.dark(clear) else SystemBarStyle.light(clear, darkColour),
            navigationBarStyle = if (dark) SystemBarStyle.dark(clear) else SystemBarStyle.light(clear, darkColour)
        )
    }
}
