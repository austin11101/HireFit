"""Generate the Phase 8B editable SVG architecture diagrams using stdlib only."""
from pathlib import Path
from html import escape
from textwrap import wrap
import argparse
import shutil

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "diagrams" / "source"
OUT = ROOT / "diagrams" / "rendered"
W, H = 1800, 1100
COLORS = {
    "blue": ("#EAF2FF", "#285A9F"),
    "teal": ("#E5F5F2", "#24786B"),
    "purple": ("#F1ECFA", "#7253A3"),
    "orange": ("#FFF1E4", "#B8671D"),
    "red": ("#FCEBED", "#AE3945"),
    "gray": ("#F1F4F7", "#627180"),
    "green": ("#EAF5E8", "#4C7A3D"),
    "white": ("#FFFFFF", "#617182"),
}

# Compact, consistent line icons. Paths use simple move/line geometry so the
# native PNG exporter can render the same editable SVG source without a runtime.
ICON_BY_KEY = {
    "candidate":"person", "recruiter":"person", "admin":"building", "support":"person",
    "platform":"api", "auth":"shield", "db":"database", "obj":"cloud", "notify":"api", "parse":"api", "ops":"server",
    "cfront":"monitor", "rfront":"monitor", "api":"api", "iam":"shield", "modules":"server", "store":"cloud", "queue":"api", "worker":"server", "cv":"document", "match":"network", "external":"cloud",
    "identity":"shield", "org":"building", "profile":"person", "jd":"document", "ingest":"api", "evidence":"document", "app":"document", "lifecycle":"api", "req":"document", "matching":"network", "assessment":"report", "challenge":"shield", "audit":"lock", "adapters":"api",
    "router":"api", "shared":"monitor", "candidate":"person", "candflow":"phone", "recruiter":"person", "recruitflow":"document",
    "user":"person", "member":"shield", "cvv":"document", "project":"document", "sharing":"shield", "profile2":"person", "draft":"document", "vacv":"document", "history":"api", "offer":"document", "assess":"report", "result":"report",
    "browser":"monitor", "front":"cloud", "runtime":"server", "secrets":"lock", "logs":"api", "object":"cloud", "email":"api", "ext":"api", "backup":"database",
    "membership":"shield", "resource":"lock", "context":"api", "rls":"lock", "cv":"document", "jd":"document", "extract":"api", "retrieve":"api", "score":"report", "explain":"document", "version":"report", "candgate":"shield", "recgate":"shield", "candview":"person", "recview":"person",
}

ICON_PATHS = {
    "monitor": [[(3,4),(21,4),(21,17),(3,17),(3,4)],[(12,17),(12,21)],[(8,21),(16,21)]],
    "phone": [[(7,2),(17,2),(18,3),(18,21),(6,21),(6,3),(7,2)],[(10,18),(14,18)]],
    "database": [[(4,5),(5,4),(8,3),(12,2),(16,3),(19,4),(20,5),(19,6),(16,7),(12,8),(8,7),(5,6),(4,5)],[(4,5),(4,18),(5,19),(8,20),(12,21),(16,20),(19,19),(20,18),(20,5)],[(4,11),(5,12),(8,13),(12,14),(16,13),(19,12),(20,11)]],
    "server": [[(4,3),(20,3),(20,10),(4,10),(4,3)],[(4,14),(20,14),(20,21),(4,21),(4,14)],[(7,6),(7.2,6)],[(10,6),(17,6)],[(7,17),(7.2,17)],[(10,17),(17,17)]],
    "cloud": [[(5,18),(3,16),(3,13),(5,10),(8,9),(9,5),(12,3),(16,3),(19,6),(19,9),(21,11),(22,14),(21,17),(19,18),(5,18)]],
    "shield": [[(12,2),(20,5),(20,11),(18,16),(15,19),(12,21),(9,19),(6,16),(4,11),(4,5),(12,2)],[(8,12),(11,15),(16,9)]],
    "lock": [[(5,10),(19,10),(19,21),(5,21),(5,10)],[(8,10),(8,7),(9,4),(12,3),(15,4),(16,7),(16,10)],[(12,14),(12,18)]],
    "document": [[(6,2),(14,2),(19,7),(19,22),(5,22),(5,3),(6,2)],[(14,2),(14,7),(19,7)],[(8,12),(16,12)],[(8,16),(16,16)]],
    "api": [[(4,12),(11,12)],[(13,12),(20,12)],[(12,4),(12,10)],[(12,14),(12,20)],[(3,9),(3,15),(5,17),(8,17),(10,15),(10,9),(8,7),(5,7),(3,9)],[(14,3),(20,3),(20,9),(14,9),(14,3)],[(14,15),(20,15),(20,21),(14,21),(14,15)]],
    "network": [[(4,5),(9,5),(12,10),(17,10)],[(5,18),(10,14),(15,18),(20,17)],[(9,5),(10,14)],[(17,10),(20,17)],[(3,3),(5,3),(5,5),(3,5),(3,3)],[(10,9),(13,9),(13,12),(10,12),(10,9)],[(17,17),(20,17),(20,20),(17,20),(17,17)]],
    "person": [[(12,3),(15,4),(16,7),(15,10),(12,11),(9,10),(8,7),(9,4),(12,3)],[(4,21),(4,18),(6,15),(9,13),(15,13),(18,15),(20,18),(20,21),(4,21)]],
    "building": [[(4,21),(4,4),(20,4),(20,21),(4,21)],[(8,7),(8,9)],[(12,7),(12,9)],[(16,7),(16,9)],[(8,12),(8,14)],[(12,12),(12,14)],[(16,12),(16,14)],[(10,21),(10,17),(14,17),(14,21)]],
    "report": [[(5,2),(15,2),(19,6),(19,22),(5,22),(5,2)],[(15,2),(15,6),(19,6)],[(8,11),(16,11)],[(8,15),(16,15)],[(8,19),(13,19)]],
}


def icon_svg(name, x, y, size, stroke):
    scale=size/24
    fragments=[]
    for path in ICON_PATHS[name]:
        points=[(x+px*scale,y+py*scale) for px,py in path]
        d="M "+" L ".join(f"{px:.2f},{py:.2f}" for px,py in points)
        fragments.append(f'<path d="{d}" fill="none" stroke="{stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>')
    return "".join(fragments)


class Diagram:
    def __init__(self, title, subtitle, footer="PROPOSED DESIGN • review gates remain open", width=W, height=H):
        self.title, self.subtitle, self.footer = title, subtitle, footer
        self.width, self.height = width, height
        self.items = []
        self.edge_items = []
        self.node_items = []
        self.overlay_items = []
        self.nodes = {}

    def group(self, x, y, w, h, label, color="gray", dashed=False):
        fill, stroke = COLORS[color]
        dash = ' stroke-dasharray="10 8"' if dashed else ""
        self.items.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="{fill}" fill-opacity="0.42" stroke="{stroke}" stroke-width="2"{dash}/>')
        self.overlay_items.append(f'<text x="{x+20}" y="{y+34}" class="group" fill="{stroke}">{escape(label)}</text>')

    def node(self, key, x, y, w, h, label, color="blue", sub=None, dashed=False, icon=None, icon_size=28):
        fill, stroke = COLORS[color]
        dash = ' stroke-dasharray="8 6"' if dashed else ""
        icon = (icon or ICON_BY_KEY.get(key)) if self.width <= 1800 else None
        self.nodes[key] = (x, y, w, h)
        self.node_items.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{fill}" stroke="{stroke}" stroke-width="2.5"{dash}/>')
        shift = 10 if icon else 0
        if icon:
            self.node_items.append(icon_svg(icon,x+12,y+(h-icon_size)/2,icon_size,stroke))
        lines = label.split("\n")
        start = y + h/2 - (len(lines)-1)*10 + (2 if sub else 7)
        for i, line in enumerate(lines):
            size_attr = ' font-size="14px"' if len(line) > 20 else ""
            self.node_items.append(f'<text x="{x+w/2+shift}" y="{start+i*23}" class="node"{size_attr}>{escape(line)}</text>')
        if sub:
            size_attr = ' font-size="11px"' if len(sub) > 30 else ""
            self.node_items.append(f'<text x="{x+w/2+shift}" y="{y+h-13}" class="sub"{size_attr}>{escape(sub)}</text>')

    def edge(self, a, b, label="", dashed=False, points=None, color="#536477"):
        ax, ay, aw, ah = self.nodes[a]
        bx, by, bw, bh = self.nodes[b]
        if points:
            pts = points
        else:
            sx, sy = ax+aw/2, ay+ah/2
            ex, ey = bx+bw/2, by+bh/2
            if abs(ex-sx) > abs(ey-sy):
                forward = ex > sx
                sy = ay+10
                ey = by+10
                sx = ax+aw if forward else ax
                ex = bx if forward else bx+bw
                mx=(sx+ex)/2
                pts=[(sx,sy),(mx,sy),(mx,ey),(ex,ey)]
            else:
                downward = ey > sy
                sy = ay+ah if downward else ay
                ey = by if downward else by+bh
                my=(sy+ey)/2
                pts=[(sx,sy),(sx,my),(ex,my),(ex,ey)]
        d = "M " + " L ".join(f"{x},{y}" for x,y in pts)
        dash = ' stroke-dasharray="9 7"' if dashed else ""
        self.edge_items.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="2.2" marker-end="url(#arrow)"{dash}/>')
        if label:
            mid = ((pts[0][0] + pts[-1][0]) / 2, (pts[0][1] + pts[-1][1]) / 2)
            self.edge_items.append(f'<text x="{mid[0]}" y="{mid[1]-8}" class="edge">{escape(label)}</text>')

    def text(self, x, y, label, cls="note", color="#34485B", anchor="start"):
        lines = wrap(label, width=max(172, self.width // 10), break_long_words=False) if cls == "note" else [label]
        spans = "".join(f'<tspan x="{x}" dy="{0 if i == 0 else 22}">{escape(line)}</tspan>' for i,line in enumerate(lines))
        self.overlay_items.append(f'<text x="{x}" y="{y}" class="{cls}" fill="{color}" text-anchor="{anchor}">{spans}</text>')

    def polyline(self, points, label="", color="#536477", dashed=False):
        d = "M " + " L ".join(f"{x},{y}" for x,y in points)
        dash = ' stroke-dasharray="9 7"' if dashed else ""
        self.edge_items.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="2.3" marker-end="url(#arrow)"{dash}/>')
        if label:
            x,y=points[len(points)//2]
            self.text(x,y-8,label,"edge",color,"middle")

    def render(self):
        body = "\n".join(self.items + self.edge_items + self.node_items + self.overlay_items)
        return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{self.width}" height="{self.height}" viewBox="0 0 {self.width} {self.height}" role="img" aria-label="{escape(self.title)}">
<defs><marker id="arrow" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto"><path d="M1,1 L11,6 L1,11 z" fill="#536477"/></marker></defs>
<style>text{{font-family:Segoe UI,Arial,sans-serif;fill:#203348}} .title{{font-size:32px;font-weight:700}} .subtitle{{font-size:17px;fill:#526477}} .group{{font-size:18px;font-weight:700}} .node{{font-size:17px;font-weight:650;text-anchor:middle}} .sub{{font-size:13px;fill:#536477;text-anchor:middle}} .edge{{font-size:13px;font-weight:600;text-anchor:middle;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round}} .note{{font-size:16px}} .small{{font-size:13px}} .legend{{font-size:14px;font-weight:600}}</style>
<rect width="100%" height="100%" fill="#FFFFFF"/>
<text x="54" y="56" class="title">{escape(self.title)}</text><text x="56" y="87" class="subtitle">{escape(self.subtitle)}</text>
{body}
<rect x="56" y="{self.height-98}" width="15" height="13" rx="3" fill="#285A9F"/><text x="78" y="{self.height-86}" class="small">Core/data</text>
<rect x="205" y="{self.height-98}" width="15" height="13" rx="3" fill="#24786B"/><text x="227" y="{self.height-86}" class="small">Candidate/org</text>
<rect x="395" y="{self.height-98}" width="15" height="13" rx="3" fill="#7253A3"/><text x="417" y="{self.height-86}" class="small">Identity/assessment</text>
<rect x="650" y="{self.height-98}" width="15" height="13" rx="3" fill="#B8671D"/><text x="672" y="{self.height-86}" class="small">Recruitment/files</text>
<rect x="880" y="{self.height-98}" width="15" height="13" rx="3" fill="#AE3945"/><text x="902" y="{self.height-86}" class="small">Unresolved / approval gate</text>
<rect x="1190" y="{self.height-98}" width="15" height="13" rx="3" fill="#627180"/><text x="1212" y="{self.height-86}" class="small">Operations/history</text>
<line x1="54" y1="{self.height-65}" x2="{self.width-54}" y2="{self.height-65}" stroke="#D6DEE7"/><text x="56" y="{self.height-32}" class="small" fill="#627180">{escape(self.footer)}</text>
<text x="{self.width-60}" y="{self.height-32}" class="small" text-anchor="end" fill="#627180">HireFit • Proposed • source/render pair</text></svg>'''


def d01():
    d=Diagram("D01 — HireFit System Context", "Actors, responsibilities, external boundaries and principal interactions")
    d.group(395,145,930,790,"HireFit platform boundary","blue")
    d.group(1390,180,350,700,"External provider boundary","orange",True)
    d.group(55,180,290,700,"People and client boundary","teal")
    d.node("candidate",80,260,235,100,"Candidate /\njobseeker","teal")
    d.node("recruiter",80,410,235,100,"Recruiter","teal")
    d.node("admin",80,560,235,110,"Organisation\nadministrator","teal")
    d.node("support",80,730,235,100,"Platform support","gray",sub="time-limited, audited")
    d.node("platform",655,310,405,170,"HireFit platform","blue",sub="profiles • vacancies • applications • assessment")
    d.node("auth",485,560,260,100,"REST API +\nauthorization","purple")
    d.node("db",820,560,250,100,"PostgreSQL","blue",sub="relational metadata")
    d.node("obj",1120,560,170,100,"Private file\nstorage","orange")
    d.node("notify",1450,300,230,95,"Email / notification\nprovider","orange",dashed=True)
    d.node("parse",1450,490,230,100,"CV/JD extraction\nprovider","orange",sub="proposed; no vendor selected",dashed=True)
    d.node("ops",1450,700,230,95,"Monitoring /\noperations","gray",dashed=True)
    d.edge("candidate","platform","profile / CV / application",points=[(315,310),(655,350)])
    d.edge("recruiter","platform","authorized vacancy review",points=[(315,460),(655,385)])
    d.edge("admin","platform","organization membership",points=[(315,615),(655,425)])
    d.edge("support","platform","approved support",points=[(315,780),(655,450)])
    d.edge("auth","platform","authorized request")
    d.edge("auth","db","authorized queries / transactions")
    d.edge("auth","obj","authorized file access",points=[(745,610),(780,690),(1205,690),(1205,660)])
    d.edge("platform","notify","minimized notices",True)
    d.edge("platform","parse","only after S/P approval",True)
    d.edge("platform","ops","minimized telemetry",True)
    d.text(70,920,"Solid: product/system boundary and required interaction", "small")
    d.text(1395,920,"Dashed: external integration proposal, not approved", "small", "#9A5C1B")
    return d


def d02():
    d=Diagram("D02 — Container Architecture", "One deployed frontend application with two role shells; modular backend and asynchronous worker")
    d.group(65,150,1665,765,"HireFit product boundary","blue")
    d.group(95,200,385,355,"Single frontend application container","teal")
    d.node("cfront",120,255,335,105,"Candidate route shell","teal",sub="candidate navigation + screens")
    d.node("rfront",120,415,335,105,"Recruiter route shell","orange",sub="recruiter / org-admin screens")
    d.node("api",570,310,330,130,"Versioned REST API","blue",sub="one backend application")
    d.node("iam",1010,220,300,115,"Authentication +\nauthorization","purple")
    d.node("modules",1010,400,300,130,"Domain modules","blue",sub="profile • vacancy • application • assessment")
    d.node("db",1450,200,220,100,"PostgreSQL","blue")
    d.node("store",1450,360,220,100,"Object storage","orange",sub="private files")
    d.node("queue",1450,540,220,100,"Durable queue","gray",sub="provider / mechanism open")
    d.node("worker",1020,620,280,115,"Background worker","gray",sub="same backend artifact")
    d.node("cv",620,620,280,115,"CV processing","orange",sub="validate • scan • extract")
    d.node("match",230,620,280,115,"Matching + assessment","purple",sub="versioned, explainable result")
    d.node("notify",1450,700,220,85,"Notification\nmechanism","gray")
    d.node("external",1450,810,220,72,"External provider\nadapters","orange",dashed=True)
    d.edge("cfront","api","HTTPS")
    d.edge("rfront","api","HTTPS")
    d.edge("api","iam")
    d.edge("iam","modules")
    d.edge("modules","db")
    d.edge("modules","store")
    d.edge("modules","queue")
    d.edge("queue","worker")
    d.edge("worker","cv")
    d.edge("worker","match",points=[(1160,735),(1160,780),(370,780),(370,735)])
    d.edge("cv","store",points=[(760,735),(760,780),(1400,780),(1400,410),(1450,410)])
    d.edge("modules","notify")
    d.edge("notify","external",dashed=True)
    d.text(95,930,"One frontend deployable contains both route shells; navigation, screens and server-authorized data remain distinct by role.")
    d.text(95,958,"Backend module boundaries are logical; API and worker are process roles, not microservices.")
    return d


def d03():
    d=Diagram("D03 — Backend Component Architecture", "Proposed modular monolith; arrows show allowed dependency or command direction")
    d.group(60,150,1680,765,"Backend application boundary","blue")
    x=[100,510,920,1330]; w=320; h=100; y=[205,375,545,715]
    cards=[
      ("identity",0,0,"Identity & access","purple"),("org",1,0,"Organization +\nmembership","teal"),("candidate",2,0,"Candidate profile","teal"),("jd",3,0,"JD & vacancy","teal"),
      ("cv",0,1,"CV & document management","orange"),("ingest",1,1,"Ingestion & extraction","orange"),("evidence",2,1,"Project evidence","orange"),("app",3,1,"Application management","blue"),
      ("lifecycle",0,2,"Lifecycle + offer\nmanagement","blue"),("req",1,2,"Requirement extraction","purple"),("matching",2,2,"Matching engine","purple"),("assessment",3,2,"Assessment + result\nversioning","purple"),
      ("challenge",0,3,"Assessment challenge\n+ correction","purple"),("notify",1,3,"Notifications","gray"),("audit",2,3,"Audit + security\nevents","gray"),("adapters",3,3,"Storage / queue /\nprovider ports","gray")]
    for key,col,row,label,color in cards:d.node(key,x[col],y[row],w,h,label,color)
    d.edge("identity","org")
    d.edge("org","jd",points=[(830,255),(850,340),(1490,340),(1490,305)])
    d.edge("cv","ingest")
    d.edge("ingest","candidate",points=[(830,425),(865,425),(865,340),(1080,340),(1080,305)])
    d.edge("ingest","evidence")
    d.edge("jd","req",points=[(1650,255),(1690,255),(1690,520),(670,520),(670,545)])
    d.edge("req","matching")
    d.edge("evidence","matching",points=[(1080,475),(1080,545)])
    d.edge("app","assessment",points=[(1490,475),(1490,545)])
    d.edge("matching","assessment")
    d.edge("assessment","challenge",points=[(1330,595),(1290,680),(260,680),(260,715)])
    d.edge("challenge","assessment",dashed=True,points=[(420,765),(460,690),(1490,690),(1490,645)])
    d.edge("lifecycle","notify",points=[(420,595),(460,680),(670,680),(670,715)])
    d.edge("lifecycle","audit",dashed=True,points=[(420,575),(450,665),(1080,665),(1080,715)])
    d.text(95,850,"Separate modules preserve ownership: Application ≠ Lifecycle/Offers. Requirement Extraction supplies versioned criteria to Matching, then Assessment.","small")
    d.text(95,878,"CV ingestion proposes reviewed facts to Candidate Profile; Project Evidence keeps candidate + CV-version provenance. Submission sends immutable context to Assessment.","small")
    d.text(95,906,"Lifecycle events drive notifications/audit. Challenge correction creates a linked result version; Assessment never mutates application status.","small")
    return d


def d04():
    d=Diagram("D04 — Frontend Architecture", "Single frontend application, two distinct route shells and shared platform components")
    d.group(65,155,1670,245,"Single deployed frontend application — shared platform","blue")
    d.node("auth",130,235,300,100,"Authentication state","purple",sub="session • organization context")
    d.node("router",520,235,300,100,"Router + route guards","blue")
    d.node("api",910,235,300,100,"Typed API client","blue",sub="versioned REST")
    d.node("shared",1300,235,350,100,"Shared accessible UI","teal",sub="forms • upload • status • errors")
    d.group(65,465,800,405,"Candidate experience — separate route shell","teal")
    d.group(935,465,800,405,"Recruiter / organization route shell","orange")
    d.node("candidate",145,555,640,110,"Candidate dashboard + profile","teal",sub="CV / project management • job discovery")
    d.node("candflow",145,720,640,110,"Applications + private drafts","teal",sub="own assessment result • challenge")
    d.node("recruiter",1015,555,640,110,"Recruiter dashboard + vacancy","orange",sub="organization • JD management")
    d.node("recruitflow",1015,720,640,110,"Authorized application review","orange",sub="recruiter assessment projection")
    d.edge("auth","router");d.edge("router","api");d.edge("api","candidate");d.edge("api","recruiter")
    d.edge("candidate","candflow");d.edge("recruiter","recruitflow")
    d.edge("shared","candidate",points=[(1300,285),(1270,390),(820,390),(820,610),(785,610)])
    d.edge("shared","recruiter",points=[(1475,335),(1700,390),(1700,500),(1335,500),(1335,555)])
    d.text(90,915,"Role-aware navigation/guards are UX only. Server-side authorization controls every route request and each result projection; candidate and recruiter payloads stay separate.")
    return d


def d05():
    d=Diagram("D05 — Logical Domain Model", "Approved product concepts with unresolved persistence shown as conditional • not a physical schema")
    d.group(55,145,1690,205,"Candidate profile and CV/evidence domain","teal")
    d.group(55,375,1690,185,"Organization and job-definition domain","orange")
    d.group(55,585,1690,330,"Recruitment, assessment and access domain","purple")
    xs=[75,360,645,930,1215,1500]; w=225
    for k,x,label,col in [("user",xs[0],"User","teal"),("profile",xs[1],"Candidate profile","teal"),("cv",xs[2],"CV","blue"),("cvv",xs[3],"CV version","blue"),("project",xs[4],"Candidate project","teal"),("evidence",xs[5],"Project evidence\n× N","orange")]:d.node(k,x,235,w,78,label,col)
    d.edge("user","profile");d.edge("profile","cv");d.edge("cv","cvv");d.edge("cvv","project");d.edge("project","evidence","",True)
    for k,x,label,col in [("org",xs[0],"Organization","orange"),("member",xs[1],"Membership /\npermission","purple"),("vacancy",xs[2],"Vacancy","orange"),("jd",xs[3],"JD / requirement\nversion","orange"),("sharing",xs[4],"JD access check","teal")]:d.node(k,x,435,w,78,label,col,sub="owned or authorized" if k=="sharing" else None)
    d.edge("org","member");d.edge("vacancy","jd")
    d.edge("org","vacancy",points=[(300,474),(330,540),(645,540),(645,474)])
    d.edge("jd","sharing")
    for k,x,label,col in [("profile2",xs[0],"Candidate profile","teal"),("draft",xs[1],"Private draft","gray"),("vacv",xs[2],"Target vacancy/JD\nversion","orange"),("app",xs[3],"Application","blue"),("history",xs[4],"Status history","gray"),("offer",xs[5],"Offer / deadline","orange")]:d.node(k,x,645,w,78,label,col,sub="candidate-owned; edit/delete" if k=="draft" else "no response duration set" if k=="offer" else None)
    d.edge("profile2","draft")
    d.edge("vacv","draft")
    d.edge("draft","app","",True)
    d.edge("vacv","app")
    d.edge("app","history")
    d.edge("app","offer",dashed=True,points=[(1165,684),(1180,740),(1215,740),(1215,684)])
    for k,x,label,col in [("assess",xs[2],"Assessment\nversion","purple"),("result",xs[3],"Result +\nexplanation","purple"),("challenge",xs[4],"Candidate challenge\n+ linked correction","purple"),("audit",xs[5],"Audit event","gray")]:d.node(k,x,790,w,78,label,col)
    d.edge("app","assess");d.edge("assess","result");d.edge("result","challenge",dashed=True);d.edge("challenge","audit")
    d.text(75,930,"Project evidence is one-to-many with candidate/CV-version provenance; physical association remains unresolved (PO-approved cardinality, DB2-OD-030).","small")
    d.text(75,953,"Draft submission creates a new application ID; persistence remains open. CV is optional at submission; no-CV applications await evidence and cannot be assessed.","small")
    d.text(75,976,"Self-assessment requires an owned or explicitly authorized JD. Recruiter assessment uses authorized application context; separate audience projections apply.","small")
    return d


def d06():
    d=Diagram("D06 — Proposed Physical Schema Relationship Map", "All 46 HF-DB-002 v1.5 tables • groups reflect the working inventory • not an authoritative ERD", width=2700, height=1700)
    cols=[55,715,1375,2035]; panel_w=610; card_w=285; card_h=65; col_gap=16; row_gap=12
    groups=[
      (0,145,"Identity & authentication","purple",[
        "users","sessions","password_reset_tokens","email_verification_tokens","user_mfa_methods","user_recovery_codes"]),
      (0,505,"Candidate profile & experience","teal",[
        "candidate_profiles","cv_skills","cv_employment_history","cv_education_history","candidate_projects","project_types"]),
      (0,865,"CV management & evidence","orange",[
        "cvs","cv_versions","cv_extractions","cv_evidence"]),
      (0,1115,"Project technology catalogue","orange",[
        "technologies","candidate_project_technologies"]),
      (1,145,"Organisation & permissions","orange",[
        "organisations","permissions","organisation_roles","role_permissions","organisation_memberships","organisation_invitations"]),
      (1,505,"Saved job descriptions","orange",[
        "saved_job_descriptions","job_description_versions","job_description_requirements"]),
      (1,715,"Vacancies","orange",[
        "vacancies","vacancy_versions","vacancy_requirements"]),
      (2,145,"Applications","blue",[
        "applications","application_status_history"]),
      (2,305,"Candidate sharing","teal",[
        "candidate_sharing_grants"]),
      (2,455,"Assessments & matching","purple",[
        "assessments","assessment_requirements","assessment_evidence","project_evaluations","assessment_results"]),
      (2,765,"Scoring configuration","purple",[
        "scoring_configurations","scoring_configuration_versions"]),
      (3,145,"Privacy & compliance","gray",[
        "privacy_requests","processing_activity_records","retention_records"]),
      (3,355,"Operational infrastructure","gray",[
        "ai_processing_jobs","notifications","audit_logs"]),
    ]
    fk_notes={
      "sessions":"user_id → users","email_verification_tokens":"user_id → users","user_mfa_methods":"user_id → users","user_recovery_codes":"user_id → users",
      "candidate_profiles":"user_id → users","cv_skills":"CV-version provenance","cv_employment_history":"CV-version provenance","cv_education_history":"CV-version provenance","candidate_projects":"CV version + source evidence",
      "project_types":"optional parent type","cvs":"candidate_profiles","cv_versions":"cvs","cv_extractions":"cv_versions","cv_evidence":"cv_extractions + CV version",
      "candidate_project_technologies":"candidate_projects + technologies","organisation_roles":"organisations","role_permissions":"organisation_roles + permissions","organisation_memberships":"organisations + users + role","organisation_invitations":"organisation + inviter/invitee",
      "job_description_versions":"saved_job_descriptions","job_description_requirements":"JD version + project type?","vacancies":"organisations + creator","vacancy_versions":"vacancies","vacancy_requirements":"vacancy version + type?",
      "applications":"candidate + org + vacancy","application_status_history":"applications + actor","candidate_sharing_grants":"candidate + CV version + recipient",
      "assessments":"candidate + versioned context","assessment_requirements":"assessments","assessment_evidence":"requirement + CV evidence","project_evaluations":"assessment + project/evidence","assessment_results":"assessments + scoring version",
      "scoring_configuration_versions":"scoring_configurations","privacy_requests":"users","processing_activity_records":"scope-specific refs","retention_records":"retention target (draft)","ai_processing_jobs":"job/resource context","notifications":"users + optional resource","audit_logs":"actor + optional target"
    }
    for gi,(col,y,label,color,tables) in enumerate(groups):
        rows=(len(tables)+1)//2
        gh=48+rows*(card_h+row_gap)+10
        x=cols[col]
        d.group(x,y,panel_w,gh,label,color)
        for i,t in enumerate(tables):
            cx=x+12+(i%2)*(card_w+col_gap); cy=y+58+(i//2)*(card_h+row_gap)
            sub=fk_notes.get(t,"see HF-DB-002 v1.5")
            d.node(t,cx,cy,card_w,card_h,t,"blue" if color in ("purple","gray") else color,sub=sub)
    d.group(55,1315,2590,205,"Relationship and decision notes","red",True)
    d.text(80,1365,"Core paths: users → candidate_profiles → cvs → cv_versions → cv_extractions / cv_evidence; cv_versions → cv_skills / cv_employment_history / cv_education_history / candidate_projects.","small")
    d.text(80,1395,"Other joins: candidate_projects ↔ technologies through candidate_project_technologies; organisations → memberships / vacancies; role ↔ permission through role_permissions; JD and vacancy versions → requirements.","small")
    d.text(80,1425,"Recruitment: candidate_profiles + vacancies → applications → application_status_history. Assessments → requirements → evidence; assessments → project_evaluations; assessments → one result; scoring versions → assessments.","small")
    d.text(80,1455,"Conditional: project → multiple evidence rows with candidate/CV-version provenance is approved, but its physical association is unresolved. No 47th table is included. Dashed red boundary marks this unresolved association only.","small")
    d.text(80,1485,"46-table inventory matches HF-DB-002 v1.5 §5; semantics follow §31 and HF-DB-MAP-001 v2.0. CV optional at submission; assessment requires validated CV. Other persistence choices remain open. Not an approved ERD.","small")
    return d


def d07():
    d=Diagram("D07 — Approved Application Lifecycle", "Only the recorded Product Owner transition graph is shown • DRAFT is a separate private pre-submission concept")
    d.group(65,145,1670,180,"Private pre-submission data — not an application status","gray")
    d.node("draft",105,210,270,78,"PRIVATE DRAFT","gray",sub="candidate-only; not assessed")
    d.group(65,355,1670,165,"Active submitted application states","blue")
    d.node("sub",110,415,250,78,"SUBMITTED","blue")
    d.node("review",485,415,275,78,"UNDER_REVIEW","blue")
    d.node("short",885,415,255,78,"SHORTLISTED","teal")
    d.node("offered",1320,415,300,78,"OFFERED","orange",sub="response deadline")
    d.edge("draft","sub","submit creates new ID",points=[(240,288),(240,345),(235,345),(235,415)])
    d.edge("sub","review")
    d.edge("review","short")
    d.edge("short","review","reason required",True,points=[(885,432),(830,380),(760,380),(760,432)])
    d.group(65,565,1670,285,"Terminal states — no outgoing transition","gray")
    terminal=[("rejected",90,"REJECTED","red"),("withdrawn",365,"WITHDRAWN","gray"),("cancelled",640,"CANCELLED","red"),("expired",915,"OFFER_EXPIRED","gray"),("declined",1190,"DECLINED","gray"),("accepted",1465,"ACCEPTED","green")]
    for key,x,label,color in terminal:d.node(key,x,630,230,80,label,color)
    d.edge("review","rejected",points=[(622,493),(622,540),(205,540),(205,630)])
    d.edge("short","rejected",points=[(1012,493),(1012,530),(205,530),(205,630)])
    d.edge("short","offered")
    d.edge("offered","rejected",points=[(1320,455),(1300,520),(260,520),(260,630)])
    d.edge("offered","expired",points=[(1320,475),(1240,540),(1030,540),(1030,630)])
    d.edge("offered","declined",points=[(1470,493),(1470,550),(1305,550),(1305,630)])
    d.edge("offered","accepted",points=[(1620,475),(1700,540),(1580,540),(1580,630)])
    d.text(90,875,"Organization: SUBMITTED→UNDER_REVIEW; UNDER_REVIEW→SHORTLISTED/REJECTED; SHORTLISTED→UNDER_REVIEW/OFFERED/REJECTED; OFFERED→REJECTED.","small")
    d.text(90,899,"Return to UNDER_REVIEW requires reason. Candidate: OFFERED→ACCEPTED/DECLINED before deadline; system expires nonresponse to OFFER_EXPIRED.","small")
    d.text(90,923,"Authorized recruiter may extend only before expiry, with reason. No default response duration is selected.","small")
    d.text(90,947,"Candidate confirms: SUBMITTED/UNDER_REVIEW/SHORTLISTED/OFFERED → WITHDRAWN (OFFERED only before acceptance).", "small")
    d.text(90,971,"Org admin/recruitment manager: same four sources → CANCELLED only exceptionally; reason/audit required. Reconsideration creates linked ID; ACCEPTED ≠ HIRED; post-acceptance withdrawal is outside; reopening never reactivates; drafts are pre-submit.","small")
    return d


def sequence(title, subtitle, participants, messages, notes):
    d=Diagram(title,subtitle)
    n=len(participants); left=130; gap=1540/max(1,n-1)
    xs=[]
    for i,participant in enumerate(participants):
        label,color,*icon_parts=participant
        icon=icon_parts[0] if icon_parts else None
        x=left+i*gap; xs.append(x)
        node_w=min(200,gap*.78)
        d.node(f"p{i}",x-node_w/2,145,node_w,72,label,color,icon=icon,icon_size=22)
        d.edge_items.append(f'<line x1="{x}" y1="217" x2="{x}" y2="880" stroke="#8291A0" stroke-width="2" stroke-dasharray="8 7"/>')
    y=270
    step=min(57,600/max(1,len(messages)-1))
    for idx,(a,b,label,ret) in enumerate(messages):
        ya=y+idx*step; xa=xs[a]; xb=xs[b]
        dash=' stroke-dasharray="8 6"' if ret else ""
        marker='url(#arrow)'
        d.edge_items.append(f'<line x1="{xa}" y1="{ya}" x2="{xb}" y2="{ya}" stroke="#536477" stroke-width="2.2" marker-end="{marker}"{dash}/>')
        d.text((xa+xb)/2,ya-9,label,"edge",anchor="middle")
    for i,note in enumerate(notes):d.text(85,920+i*28,note,"note")
    return d


def d08():
    p=[("Candidate","teal","person"),("Backend\nAPI","blue","api"),("Private object\nstore","orange","cloud"),("Trusted\nvalidation +\nscan","red","shield"),("Quarantine /\naccepted\nstate","gray","lock"),("Queue +\nworker","gray","server"),("Parser\nadapter","purple","api"),("Profile/status\n+ audit","teal","person")]
    m=[(0,1,"request upload intent",False),(1,1,"authenticate + authorize owner; check policy",False),(1,0,"scoped, short-lived upload instruction",True),(0,2,"transfer file bytes",False),(2,1,"upload completion signal",True),(1,3,"validate object, signature, size + type",False),(3,4,"place in quarantine before scan",False),(3,3,"malware + file-safety checks",False),(3,4,"unsafe: mark rejected; deny processing",False),(4,1,"rejection + safe failure status",True),(1,0,"tell candidate upload was rejected",True),(3,4,"clean: mark accepted",False),(4,5,"enqueue accepted version only",False),(5,2,"read accepted object after reauthorization",False),(5,6,"extract only accepted file",False),(6,5,"facts + confidence + source spans",True),(5,7,"persist suggestions, status + audit",False),(7,0,"completed / partial / retryable failure",True)]
    return sequence("D08 — CV Processing Sequence","Upload intent, scoped transfer, validation/quarantine, safe asynchronous extraction and candidate status",p,m,["Unsafe, invalid or unscannable object stays quarantined/rejected; it is never enqueued for ordinary extraction.","Accepted files alone enter the worker path. Retry, deduplication and idempotency mechanisms remain technical decisions; provider remains unselected.","Candidate receives sanitized status. Suggestions preserve provenance; curated facts are never overwritten silently."])


def d09():
    d=Diagram("D09 — Matching and Assessment Architecture", "Versioned input → evidence evaluation → separate category scoring → explanations and authorized projections")
    d.group(55,150,1690,710,"Assessment pipeline — proposed components","purple")
    xs=[85,360,635,910,1185,1460]
    d.node("cv",xs[0],240,220,105,"CV / profile\nsnapshot","teal",sub="validated version for assessment")
    d.node("jd",xs[0],440,220,105,"JD / vacancy\nrequirement snapshot","orange",sub="exact version by context")
    d.node("extract",xs[1],340,220,120,"Requirement\nnormalization","purple")
    d.node("retrieve",xs[2],340,220,120,"Authorized evidence\nretrieval","blue")
    d.node("skills",xs[3],200,220,100,"Skills +\nqualifications","teal")
    d.node("experience",xs[3],350,220,120,"Relevant project\nexperience","orange")
    d.node("respons",xs[3],520,220,100,"Responsibilities\nalignment","blue")
    d.node("score",xs[4],340,220,120,"Scoring aggregation","purple",sub="approved weights unchanged")
    d.node("explain",xs[5],230,220,110,"Evidence +\nexplanation","teal")
    d.node("version",xs[5],420,220,110,"Immutable assessment\nversion","blue")
    d.edge("cv","extract","candidate facts")
    d.edge("jd","extract","requirements")
    d.edge("extract","retrieve")
    d.edge("retrieve","skills")
    d.edge("retrieve","experience")
    d.edge("retrieve","respons")
    d.edge("skills","score")
    d.edge("experience","score")
    d.edge("respons","score")
    d.edge("score","explain")
    d.edge("score","version")
    d.edge("explain","version")
    d.group(95,650,1610,210,"Separate audience authorization and projection — independent checks","blue")
    d.node("candgate",145,715,315,95,"Candidate authorization","teal",sub="own eligible assessment only")
    d.node("candview",530,715,330,95,"Candidate-safe projection","teal",sub="approved scores, coverage, evidence")
    d.node("recgate",945,715,315,95,"Recruiter authorization","orange",sub="organization + application context")
    d.node("recview",1330,715,330,95,"Recruiter projection","orange",sub="independently scoped fields")
    d.edge("version","candgate",points=[(1680,475),(1700,610),(300,610),(300,715)])
    d.edge("candgate","candview")
    d.edge("version","recgate",points=[(1640,475),(1650,625),(1100,625),(1100,715)])
    d.edge("recgate","recview")
    d.text(80,910,"Experience compares project type/count, direct vs related evidence, similarity, complexity, contribution, recency and quality; count each project once per criterion.")
    d.text(80,944,"Missing evidence = unknown, not proof of absence; no weights changed.")
    d.text(80,978,"PO-PACK-02: CV optional at submission; application waits for evidence; assessment requires supplied, validated CV and pins its version.")
    return d


def d10():
    p=[("Assessment\ninitiator","teal"),("Assessment\nAPI","blue"),("Context\ngate","purple"),("Requirement\nservice","purple"),("Evidence\nmatcher","orange"),("Result\nstore","blue"),("Candidate\ngate","teal"),("Recruiter\ngate","orange"),("Review\nauthority","purple")]
    m=[(0,1,"self or app request",False),(1,2,"authorize + pin inputs",False),(2,3,"versioned requirements",False),(3,4,"criteria + config version",False),(4,5,"evidence + score",False),(5,1,"persist immutable result version",True),(1,6,"candidate projection request",False),(6,5,"owner + eligibility",False),(5,6,"approved fields only",True),(1,7,"recruiter projection request",False),(7,5,"org + app; rejection blocks ordinary view/download",False),(5,7,"authorized recruiter fields while permitted",True),(6,1,"challenge own eligible version",False),(1,8,"separately authorized restricted review",False),(8,5,"uphold or request/correct new run",False),(5,5,"link new version; preserve prior",False),(1,6,"safe notice; status unchanged",False)]
    return sequence("D10 — Assessment and Challenge Sequence","Separate candidate/recruiter authorization, safe projections and auditable assessment correction",p,m,["Candidate: own eligible result; self-assessment requires owned/authorized JD; fields are allowlisted.","Final rejection ends ordinary recruiter assessment/evidence access. Audit/legal access needs separate authorization (PO-PACK-01).","CV optional at submission; assessment waits for validated CV. Each assessment pins its version; challenges link new versions."])


def d11():
    d=Diagram("D11 — Tenant Isolation and Authorization", "Conceptual authorization controls • RLS and Security/Privacy approval remain pending")
    d.group(55,155,370,650,"Untrusted client boundary","red",True)
    d.group(475,155,790,650,"HireFit backend trust boundary","blue")
    d.group(1315,155,430,650,"Persistence and audit boundary","purple",True)
    d.node("user",100,260,270,100,"Authenticated user","teal")
    d.node("claims",100,455,270,115,"Client role / tenant\nclaims untrusted","red")
    d.node("authn",520,230,300,110,"Identity + session\nverification","blue")
    d.node("membership",900,230,300,110,"Membership +\npermission evaluation","purple")
    d.node("resource",520,450,300,120,"Resource ownership +\nworkflow authorization","teal")
    d.node("context",900,450,300,120,"Trusted request/transaction\ncontext","blue")
    d.node("candidate",520,660,300,100,"Candidate-owned\ndata scope","teal")
    d.node("org",900,660,300,100,"Organization-owned +\napplication scope","orange")
    d.node("db",1360,255,320,110,"PostgreSQL role +\nscoped query","blue")
    d.node("rls",1360,450,320,110,"RLS defense-in-depth","red",sub="option; validate with TL + S/P")
    d.node("audit",1360,660,320,100,"Purpose-bound audit","gray")
    d.edge("user","authn","HTTPS request")
    d.edge("claims","authn","never trust as authority",True)
    d.edge("authn","membership")
    d.edge("membership","resource")
    d.edge("resource","context")
    d.edge("context","db")
    d.edge("resource","candidate")
    d.edge("resource","org")
    d.edge("db","rls",dashed=True)
    d.edge("rls","audit",dashed=True)
    d.text(70,875,"Withdrawal/final rejection revoke ordinary recruiter access (PO-PACK-01). Assessment authorization also requires the D09/D10 supplied, validated-CV gate (PO-PACK-02).")
    d.text(70,955,"Application access ≠ sharing grant. RLS supplements, never replaces, backend checks. PostgreSQL roles/context/pooling need TL + S/P validation.")
    return d


def d12():
    d=Diagram("D12 — Proposed MVP Deployment Architecture", "Provider-neutral managed topology proposal • no infrastructure/provider decision or production control is approved")
    d.group(60,150,325,670,"Public edge","teal")
    d.group(435,150,690,670,"Private application network","blue")
    d.group(1175,150,560,670,"Managed data and external boundaries","purple")
    d.node("browser",100,250,245,90,"Client browsers","teal")
    d.node("front",100,450,245,110,"Frontend hosting\n(static/web tier)","blue")
    d.node("runtime",490,230,270,110,"Backend API runtime","blue")
    d.node("worker",810,230,270,110,"Worker runtime\nsame backend artifact","gray")
    d.node("secrets",490,440,270,100,"Secrets / config\nservice","red")
    d.node("logs",810,440,270,100,"Logs / metrics /\nmonitoring","gray")
    d.node("db",1235,220,220,100,"Managed\nPostgreSQL","blue")
    d.node("object",1500,220,205,100,"Private object\nstorage","orange")
    d.node("email",1235,430,220,100,"Email provider","orange",dashed=True)
    d.node("ext",1500,430,205,100,"Parsing / AI\nprovider?","red",dashed=True)
    d.node("queue",1235,650,220,100,"Managed durable\nqueue","gray",sub="async jobs")
    d.node("backup",1500,650,205,100,"Backup /\nrecovery","gray")
    d.edge("browser","front","HTTPS")
    d.edge("front","runtime","HTTPS API")
    d.edge("runtime","queue","producer",points=[(760,315),(790,370),(1155,370),(1155,680),(1235,680)])
    d.edge("queue","worker","consumer",points=[(1235,700),(1145,700),(1145,300),(1080,300)])
    d.edge("runtime","db",points=[(760,285),(800,370),(1200,370),(1200,270),(1235,270)])
    d.edge("worker","db")
    d.edge("runtime","object",points=[(760,285),(790,390),(1475,390),(1475,270),(1500,270)])
    d.edge("worker","object",points=[(945,340),(945,370),(1600,370),(1600,320)])
    d.edge("worker","email",dashed=True)
    d.edge("worker","ext",dashed=True,points=[(945,340),(945,380),(1600,380),(1600,430)])
    d.edge("db","backup",points=[(1345,320),(1480,355),(1480,650),(1500,650)])
    d.text(70,875,"Managed queue is outside the application network. API/runtime produces durable jobs; the separately deployed worker consumes them over authenticated private service connections.")
    d.text(70,910,"Browsers never reach queue, database or object storage directly. Secrets/monitoring are shared controls; provider, credentials, encryption and production settings remain proposals.")
    return d


BUILDERS=[
    ("D01-system-context",d01),("D02-container-architecture",d02),
    ("D03-backend-components",d03),("D04-frontend-architecture",d04),
    ("D05-logical-domain-model",d05),("D06-proposed-database-erd",d06),
    ("D07-application-lifecycle",d07),("D08-cv-processing-sequence",d08),
    ("D09-matching-assessment-architecture",d09),("D10-assessment-sequence",d10),
    ("D11-tenant-authorization",d11),("D12-deployment-architecture",d12),
]

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--only",nargs="+",help="Render only these diagram stems (for controlled corrections)")
    args=parser.parse_args()
    SRC.mkdir(parents=True,exist_ok=True); OUT.mkdir(parents=True,exist_ok=True)
    for stem,builder in BUILDERS:
        if args.only and stem not in args.only: continue
        svg=builder().render()
        source=SRC/f"{stem}.svg"
        source.write_text(svg,encoding="utf-8")
        shutil.copyfile(source,OUT/f"{stem}.svg")
        print(source.name)

if __name__ == "__main__": main()
