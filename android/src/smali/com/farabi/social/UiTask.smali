.class public Lcom/farabi/social/UiTask;
.super Ljava/lang/Object;
.implements Ljava/lang/Runnable;

.field private a:Landroid/app/Activity;
.field private l:Z

.method public constructor <init>(Landroid/app/Activity;Z)V
    .registers 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lcom/farabi/social/UiTask;->a:Landroid/app/Activity;
    iput-boolean p2, p0, Lcom/farabi/social/UiTask;->l:Z
    return-void
.end method

.method public run()V
    .registers 4
    iget-object v0, p0, Lcom/farabi/social/UiTask;->a:Landroid/app/Activity;
    invoke-virtual {v0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;
    move-result-object v0
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;
    move-result-object v0
    # LIGHT_NAVIGATION_BAR (no layout-fullscreen, so the keyboard can resize the page)
    const/16 v1, 0x10
    iget-boolean v2, p0, Lcom/farabi/social/UiTask;->l:Z
    if-eqz v2, :set
    # + LIGHT_STATUS_BAR
    const/16 v1, 0x2010
    :set
    invoke-virtual {v0, v1}, Landroid/view/View;->setSystemUiVisibility(I)V
    return-void
.end method
