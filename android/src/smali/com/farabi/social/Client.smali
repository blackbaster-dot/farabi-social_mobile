.class public Lcom/farabi/social/Client;
.super Landroid/webkit/WebViewClient;
.source "Client.java"

# Loads the live site; if the phone is offline or the site can't be reached, falls back to the copy inside the APK.
.method public constructor <init>()V
    .registers 1
    invoke-direct {p0}, Landroid/webkit/WebViewClient;-><init>()V
    return-void
.end method

.method public onReceivedError(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;Landroid/webkit/WebResourceError;)V
    .registers 6
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->isForMainFrame()Z
    move-result v0
    if-eqz v0, :cond_end
    const-string v1, "file:///android_asset/www/mobile.html?sb=0&offline=1"
    invoke-virtual {p1, v1}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V
    :cond_end
    return-void
.end method

# Site answers but the page is missing (404) or broken (5xx): also fall back to the copy inside the APK.
.method public onReceivedHttpError(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;Landroid/webkit/WebResourceResponse;)V
    .registers 7
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->isForMainFrame()Z
    move-result v0
    if-eqz v0, :cond_end
    invoke-virtual {p3}, Landroid/webkit/WebResourceResponse;->getStatusCode()I
    move-result v0
    const/16 v1, 0x190
    if-lt v0, v1, :cond_end
    const-string v1, "file:///android_asset/www/mobile.html?sb=0&offline=1"
    invoke-virtual {p1, v1}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V
    :cond_end
    return-void
.end method
