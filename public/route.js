(function (root) {
  function parsePath(pathname) {
    return String(pathname || "").split("/").filter(Boolean).map((segment) => {
      try {
        return decodeURIComponent(segment).trim().replace(/\s+/g, "-");
      } catch {
        return "";
      }
    });
  }

  const api = { parsePath };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LyrionRoute = api;
})(typeof window !== "undefined" ? window : globalThis);
