# Assembles every *.src.html of this folder into docs/prototypes/ of the Forgeron repo.
# Usage: python3 -I build.py            (all pages)
#        python3 -I build.py helpdesk   (one page: helpdesk.src.html)
# Paths are relative to this file, so it runs from any checkout of the repository.
import json, base64, sys, os, glob
S = os.path.dirname(os.path.abspath(__file__))
D = os.path.normpath(os.path.join(S, "..")) + os.sep
icons = open(S+"/icons.json").read().strip()
anvil = json.load(open(S+"/anvil.json"))["a16"]
fd = os.path.normpath(os.path.join(S, "../../../packages/ui/tokens/fonts")) + os.sep
ff = ""
for w, f in [(400,"Regular"),(500,"Medium"),(700,"Bold")]:
    b = base64.b64encode(open(fd+f"ForgeSans-{f}.otf","rb").read()).decode()
    ff += f'@font-face{{font-family:"Forge Sans";font-weight:{w};font-display:swap;src:url(data:font/otf;base64,{b}) format("opentype")}}\n'
base_css = open(S+"/base.css").read(); base_js = open(S+"/base.js").read()
only = sys.argv[1:]
for src in sorted(glob.glob(S+"/*.src.html")):
    name = os.path.basename(src)[:-len(".src.html")]
    if only and name not in only: continue
    out = "console-home.html" if name == "console" else name + ".html"
    t = open(src).read().replace("/*BASE*/", base_css).replace("/*BASEJS*/", base_js)
    t = t.replace("/*ICONS*/", icons).replace("/*ANVIL*/", anvil).replace("/*FONTS*/", ff)
    open(D+out, "w").write(t)
    print("built", out)
