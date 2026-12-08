.class public Lcom/farabi/social/Bridge;
.super Ljava/lang/Object;

.field private a:Landroid/app/Activity;

.method public constructor <init>(Landroid/app/Activity;)V
    .registers 2
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lcom/farabi/social/Bridge;->a:Landroid/app/Activity;
    return-void
.end method

# Called from JS: Native.setLight(true) = dark status-bar icons (for white headers)
.method public setLight(Z)V
    .registers 4
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    new-instance v0, Lcom/farabi/social/UiTask;
    iget-object v1, p0, Lcom/farabi/social/Bridge;->a:Landroid/app/Activity;
    invoke-direct {v0, v1, p1}, Lcom/farabi/social/UiTask;-><init>(Landroid/app/Activity;Z)V
    invoke-virtual {v1, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    return-void
.end method

# Called from JS: Native.setBars(true) = dark status and navigation bars with light icons (v1.32+)
.method public setBars(Z)V
    .registers 5
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    const/4 v2, 0x1
    xor-int/2addr v2, p1
    new-instance v0, Lcom/farabi/social/UiTask;
    iget-object v1, p0, Lcom/farabi/social/Bridge;->a:Landroid/app/Activity;
    invoke-direct {v0, v1, v2}, Lcom/farabi/social/UiTask;-><init>(Landroid/app/Activity;Z)V
    invoke-virtual {v1, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    return-void
.end method
