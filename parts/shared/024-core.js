try {
  history.scrollRestoration = "manual";
} catch {}
function toTop() {
  const e = document.documentElement;
  ((e.style.scrollBehavior = "auto"), (e.style.overflowAnchor = "none"));
  const t = () => {
    (document.activeElement && document.activeElement.blur && document.activeElement.blur(),
      window.scrollTo(0, 0),
      (e.scrollTop = 0),
      (document.body.scrollTop = 0));
  };
  (t(), requestAnimationFrame(t));
}
function logout(e) {
  $("#nmAsk") && ((nmAsking = !1), closeModal());
  try {
    const t = nmToken();
    t &&
      fetch(NM_API_BASE + "/api/auth/logout", {
        method: "POST",
        headers: { Authorization: "Bearer " + t },
        keepalive: !0,
      }).catch(() => {});
  } catch {}
  nmResetEnt();
  try {
    nmResetServerState();
  } catch {}
  ((NM_MEM = null), (S.fanId = null), (S.page = "login"), e === "idle" && closePop());
  try {
    (sessionStorage.removeItem(SESSION),
      sessionStorage.removeItem("nm_api_token"),
      e !== "idle" && sessionStorage.removeItem("nm_view"));
  } catch {}
  try {
    window.google &&
      google.accounts &&
      google.accounts.id &&
      google.accounts.id.disableAutoSelect();
  } catch {}
  (render(), window.scrollTo(0, 0));
}
