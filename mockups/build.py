# Generates neutral demo screenshots (fake data, no client branding) for the public portfolio.
import subprocess, os, sys
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
OUT = os.path.abspath("../assets/images")
HERE = os.path.abspath(".")

BASE = """<meta charset=utf-8><style>
*{box-sizing:border-box;margin:0}body{font-family:'Segoe UI',Arial,sans-serif;font-size:15px;color:#1f2a24;background:#f5f7f5;width:%dpx;height:%dpx;overflow:hidden}
.app{display:flex;height:100%%}.side{width:230px;background:#1f5a34;color:#dff1e5;padding:22px 16px;display:flex;flex-direction:column;gap:6px}
.logo{font-weight:700;font-size:22px;color:#fff;margin-bottom:22px;letter-spacing:.5px}.logo b{color:#9be3b0}
.nav{padding:10px 12px;border-radius:8px;font-size:14px}.nav.on{background:#2f7a49;color:#fff}.sec{font-size:11px;opacity:.6;margin:16px 12px 4px;text-transform:uppercase}
.main{flex:1;display:flex;flex-direction:column}.top{height:54px;background:#fff;border-bottom:1px solid #e0e6e1;display:flex;align-items:center;justify-content:space-between;padding:0 26px;font-weight:600}
.btn{background:#2f7a49;color:#fff;padding:9px 16px;border-radius:8px;font-size:13px;font-weight:600;display:inline-block}.btn.o{background:#fff;color:#2f7a49;border:1px solid #2f7a49}
.body{padding:26px;flex:1;overflow:hidden}.cards{display:flex;gap:18px;margin-bottom:22px}.card{background:#fff;border:1px solid #e0e6e1;border-radius:12px;padding:18px 20px;flex:1}
.card small{color:#6b7a70;font-size:13px}.card h2{font-size:34px;margin-top:6px;color:#1f5a34}
table{width:100%%;border-collapse:collapse;background:#fff;border:1px solid #e0e6e1;border-radius:12px;overflow:hidden}th{background:#eef3ef;text-align:left;font-size:12px;color:#55645a;padding:13px 16px;text-transform:uppercase}
td{padding:14px 16px;border-top:1px solid #edf1ee;font-size:14px}.tag{padding:4px 10px;border-radius:99px;font-size:12px;font-weight:600}.g{background:#dff3e5;color:#1f6b3a}.y{background:#fdf1cf;color:#8a6400}.r{background:#fbe0dd;color:#a3271b}.b{background:#dde9fb;color:#24508f}
.steps{display:flex;justify-content:space-between;margin:10px 40px 30px;position:relative}.steps:before{content:'';position:absolute;top:17px;left:20px;right:20px;border-top:2px solid #cfdad2}
.step{position:relative;text-align:center;font-size:13px;color:#55645a;width:120px}.step i{display:block;margin:0 auto 8px;width:36px;height:36px;border-radius:50%%;background:#fff;border:2px solid #cfdad2;line-height:32px;font-style:normal;font-weight:700}.step.on i{background:#2f7a49;border-color:#2f7a49;color:#fff}
.panel{background:#fff;border:1px solid #e0e6e1;border-radius:12px;padding:20px;margin-bottom:16px}.panel h3{font-size:16px;margin-bottom:10px}.line{height:10px;border-radius:5px;background:#e6ece8;margin:9px 0}
.field{border:1px solid #cfdad2;border-radius:8px;padding:11px 14px;color:#8a978e;background:#fff;margin:8px 0}
.clause{border-left:4px solid #2f7a49;background:#fff;padding:14px 18px;border-radius:0 10px 10px 0;margin-bottom:14px;border-top:1px solid #e0e6e1;border-right:1px solid #e0e6e1;border-bottom:1px solid #e0e6e1}
.clause.w{border-left-color:#e0a800}.clause p{margin:6px 0;line-height:1.5}.clause em{color:#6b7a70;font-size:13px}
</style>"""

def shell(w,h,active,title,content,btn="Nouveau contrat"):
    items=["Tableau de bord","Nouveau contrat","Modèles","Décisions IA","Flux de validation"]
    nav="".join(f'<div class="nav{" on" if i==active else ""}">{t}</div>' for i,t in enumerate(items))
    return BASE%(w,h)+f'<div class=app><div class=side><div class=logo>Lexi<b>Flow</b></div><div class=sec>Contrats</div>{nav}<div class=sec>Administration</div><div class=nav>Utilisateurs</div><div class=nav>Paramètres</div></div><div class=main><div class=top><span>{title}</span><span class=btn>{btn}</span></div><div class=body>{content}</div></div></div>'

def rows(data):
    return "".join("<tr>"+"".join(f"<td>{c}</td>" for c in r)+"</tr>" for r in data)

def tg(t,c): return f'<span class="tag {c}">{t}</span>'

pages={}

contracts=[("CTR-2026-014","Contrat de prestation — Société Alpha","Prestation de services",tg("En revue","y"),"12/11/2026"),
("CTR-2026-013","Accord de confidentialité — Société Beta","NDA",tg("Validé","g"),"10/11/2026"),
("CTR-2026-012","Contrat de maintenance — Société Gamma","Maintenance",tg("En attente","b"),"07/11/2026"),
("CTR-2026-011","Avenant n°2 — Société Delta","Avenant",tg("Validé","g"),"03/11/2026"),
("CTR-2026-010","Contrat de licence — Société Epsilon","Licence",tg("Rejeté","r"),"29/10/2026"),
("CTR-2026-009","Contrat de bail — Société Zeta","Bail",tg("Validé","g"),"22/10/2026"),
("CTR-2026-008","Contrat cadre — Société Eta","Cadre",tg("En revue","y"),"18/10/2026"),
("CTR-2026-007","Contrat de sous-traitance — Société Theta","Sous-traitance",tg("Validé","g"),"15/10/2026")]
pages["project-contrat-dashboard.png"]=(2048,968,shell(2048,968,0,"Tableau de bord",
 '<div class=cards><div class=card><small>Contrats en cours</small><h2>24</h2></div><div class=card><small>En attente de validation</small><h2>13</h2></div><div class=card><small>Points à vérifier</small><h2>7</h2></div><div class=card><small>Validés ce mois</small><h2>18</h2></div></div>'
 '<table><tr><th>Référence<th>Intitulé<th>Type<th>Statut<th>Date</tr>'+rows(contracts)+rows(contracts[:4])+'</table>'))

pages["project-contrat-flux.png"]=(2048,982,shell(2048,982,4,"Flux de validation",
 '<div class=steps>'+"".join(f'<div class="step{" on" if i<3 else ""}"><i>{i+1}</i>{t}</div>' for i,t in enumerate(["Rédaction","Génération IA","Revue juridique","Validation","Signature"]))+'</div>'
 '<div class=panel><h3>Points de contrôle</h3>'+"".join(f'<div class=line style="width:{w}%"></div>' for w in (92,78,85,60,70,88))+'</div>'
 '<div class=panel><h3>Historique</h3><table><tr><th>Étape<th>Intervenant<th>Statut<th>Date</tr>'+rows([("Génération","Assistant IA",tg("Terminé","g"),"12/11 09:14"),("Revue","Juriste A",tg("En cours","y"),"12/11 10:02"),("Validation","Responsable",tg("À venir","b"),"—")])+'</table></div>'))

pages["project-contrat-nouveau.png"]=(2048,978,shell(2048,978,1,"Nouveau contrat",
 '<div class=steps>'+"".join(f'<div class="step{" on" if i==0 else ""}"><i>{i+1}</i>{t}</div>' for i,t in enumerate(["Modèle","Faits saisis","Génération","Revue","Export"]))+'</div>'
 '<div class=panel><h3>Choisir un modèle</h3><div class=field>Contrat de prestation de services (.docx)</div><div class=field>Partie A : Société Alpha</div><div class=field>Partie B : Société Beta</div></div>'
 '<div class=panel><h3>Faits du dossier</h3><div class=field>Objet du contrat…</div><div class=field>Durée, montant, pénalités…</div><div style="display:flex;gap:8px;margin-top:10px">'+tg("Confidentialité","g")+tg("Résiliation","g")+tg("Propriété intellectuelle","g")+tg("Responsabilité","y")+'</div></div>'
 '<span class=btn>Générer le contrat</span>'))

pages["project-contrat-templates.png"]=(2048,982,shell(2048,982,2,"Modèles de contrats",
 '<table><tr><th>Modèle<th>Type<th>Clauses<th>Version<th>Statut</tr>'+rows([("Prestation de services","Services","24","v3",tg("Actif","g")),("Accord de confidentialité","NDA","11","v5",tg("Actif","g")),("Contrat de maintenance","Maintenance","19","v2",tg("Actif","g")),("Contrat de licence","Licence","27","v1",tg("Brouillon","y")),("Avenant","Avenant","8","v4",tg("Actif","g")),("Contrat cadre","Cadre","31","v2",tg("Actif","g")),("Bail","Bail","22","v1",tg("Brouillon","y"))]*2)+'</table>',btn="Importer un modèle"))

pages["project-contrat-decisions.png"]=(1600,766,shell(1600,766,3,"Décisions IA — CTR-2026-014",
 '<div class=clause><b>Article 4 — Confidentialité</b><p>Chaque partie s\'engage à ne pas divulguer les informations de l\'autre partie pendant la durée du contrat et deux ans après son terme.</p><em>Score de confiance 94 % · conforme au modèle</em><br><br><span class=btn>Accepter</span> <span class="btn o">Modifier</span></div>'
 '<div class="clause w"><b>Article 7 — Pénalités de retard</b><p>Le montant des pénalités diffère du modèle. Vérification recommandée avant signature.</p><em>Score de confiance 61 % · à vérifier</em><br><br><span class=btn>Accepter</span> <span class="btn o">Modifier</span></div>'
 '<div class=clause><b>Article 9 — Résiliation</b><p>Chaque partie peut résilier le contrat avec un préavis de trente jours, par lettre recommandée.</p><em>Score de confiance 91 % · conforme au modèle</em></div>',btn="Exporter .docx"))

def chat(dark):
    bg,fg,pn,bd,ac=("#0f1512","#e3ece6","#17201b","#26332b","#4fd37f") if dark else ("#f7f9f7","#1f2a24","#fff","#e0e6e1","#2f7a49")
    msgs=[("Quelles sont les conditions de validité d'une signature électronique ?",False),
          ("Une signature électronique est valable lorsqu'elle identifie son auteur et garantit l'intégrité de l'acte. Pour un niveau de preuve renforcé, on s'appuie sur une signature qualifiée, présumée fiable jusqu'à preuve contraire.",True),
          ("Et pour un contrat conclu à distance ?",False),
          ("Le contrat à distance doit respecter les obligations d'information précontractuelle et permettre au signataire de relire et corriger avant validation.",True)]
    m="".join(f'<div style="margin:14px 0;display:flex;justify-content:{"flex-end" if not a else "flex-start"}"><div style="max-width:78%;padding:14px 18px;border-radius:14px;background:{pn if a else ac};color:{fg if a else (bg if dark else "#fff")};border:1px solid {bd};line-height:1.55">{t}</div></div>' for t,a in msgs)
    src="".join(f'<div style="border:1px solid {bd};background:{pn};border-radius:10px;padding:12px;margin-bottom:10px;font-size:13px"><b style="color:{ac}">Source {i}</b><br>Extrait du corpus juridique — référence {i}A</div>' for i in (1,2,3))
    return f'<meta charset=utf-8><style>*{{box-sizing:border-box;margin:0}}body{{font-family:Segoe UI,Arial;width:1920px;height:1080px;background:{bg};color:{fg};overflow:hidden;font-size:16px}}</style><div style="display:flex;height:100%"><div style="width:280px;border-right:1px solid {bd};padding:22px"><div style="font-weight:700;font-size:20px;margin-bottom:18px">Lexi<span style="color:{ac}">Chat</span></div><div style="background:{ac};color:{bg if dark else "#fff"};padding:10px 14px;border-radius:8px;font-weight:600;margin-bottom:18px">Nouvelle conversation</div>'+"".join(f'<div style="padding:9px 6px;opacity:.75;font-size:14px;border-bottom:1px solid {bd}">Question juridique n°{i}</div>' for i in range(1,9))+f'</div><div style="flex:1;padding:30px 60px;display:flex;flex-direction:column"><div style="flex:1">{m}</div><div style="border:1px solid {bd};background:{pn};border-radius:12px;padding:16px 20px;opacity:.8">Posez votre question juridique…</div></div><div style="width:360px;border-left:1px solid {bd};padding:22px"><b>Références</b><div style="margin-top:14px">{src}</div></div></div>'
pages["project-ai-juridique-dark.png"]=(1920,1077,chat(True))
pages["project-ai-juridique-light.png"]=(1920,1083,chat(False))

# --- diagrams ---
DBASE="""<meta charset=utf-8><style>*{box-sizing:border-box;margin:0}body{font-family:'Segoe UI',Arial;width:%dpx;height:%dpx;background:#fff;color:#1c2b3a;padding:34px 40px;overflow:hidden}
h1{font-size:24px;margin-bottom:22px}.row{display:flex;align-items:stretch;gap:16px;margin-bottom:22px}.box{flex:1;border:2px solid #2d6a8f;border-radius:12px;padding:14px;background:#f2f8fc}
.box h3{font-size:15px;color:#fff;background:#2d6a8f;margin:-14px -14px 12px;padding:9px 14px;border-radius:9px 9px 0 0}ul{padding:0}.box li{list-style:none;font-size:13px;padding:6px 8px;border:1px solid #cfe0ea;border-radius:6px;margin-bottom:6px;background:#fff}
.arr{align-self:center;font-size:26px;color:#2d6a8f}.chips{display:flex;gap:10px;flex-wrap:wrap}.chip{padding:9px 16px;border:2px solid #2d6a8f;border-radius:99px;font-size:14px;font-weight:600;background:#fff}
</style>"""
def box(t,items): return f'<div class=box><h3>{t}</h3><ul>'+"".join(f"<li>{i}</li>" for i in items)+'</ul></div>'
def flow(*b): return '<div class=row>'+'<div class=arr>➜</div>'.join(b)+'</div>'
pages["project-datalake-pipeline.png"]=(1536,1024,DBASE%(1536,1024)+'<h1>Fig. 1 — Pipeline Data Lake : collecte et traitement</h1>'+
 flow(box("1. Collecte",["Sites web","API ouvertes","Fichiers PDF / Excel"]),box("2. Stockage",["Object store S3","Données brutes","Archivage"]),box("3. Traitement",["Orchestration Airflow","OCR / extraction","Nettoyage Spark"]),box("4. Consommation",["Moteur de recherche","API REST","Tableaux de bord"]))+
 '<div class=chips><span class=chip>Airflow</span><span class=chip>Spark</span><span class=chip>S3</span><span class=chip>Elasticsearch</span><span class=chip>PostgreSQL</span></div>')
pages["project-datalake-watchtower.png"]=(1536,1024,DBASE%(1536,1024)+'<h1>Fig. 2 — Contrôle qualité et supervision des données</h1>'+
 flow(box("Règles de calcul",["Validation des schémas","Contrôles de cohérence","Scores de qualité"]),box("Supervision",["Suivi des DAGs","Alertes","Reprise automatique"]),box("Restitution",["Requêtes SQL","Dashboards","Rapports"]))+
 '<div class=row><div class=box style="background:#10202e;border-color:#10202e"><h3 style="background:#2d6a8f">Console de supervision</h3><div style="display:flex;gap:30px;color:#fff;font-size:15px;padding-top:6px"><div>DAGs<br><b style="font-size:34px">24</b></div><div>Réussis<br><b style="font-size:34px;color:#6fe39a">18</b></div><div>Échecs<br><b style="font-size:34px;color:#ff8a7a">2</b></div><div>Qualité<br><b style="font-size:34px">98,6 %</b></div></div></div></div>')
pages["project-event-repo.png"]=(1024,682,DBASE%(1024,682)+'<h1 style="font-size:20px">Event Repository — architecture globale</h1>'+
 '<div class=chips style="margin-bottom:18px"><span class=chip>Java 17</span><span class=chip>Spring</span><span class=chip>Kafka</span><span class=chip>Avro</span><span class=chip>Oracle</span><span class=chip>MongoDB</span></div>'+
 flow(box("Sources",["Systèmes métiers","Applications"]),box("Producteurs",["Extraction","Publication d'événements"]),box("Bus Kafka",["Topics","Schema Registry"]),box("Projecteurs",["Consommation","Stockage cible"])))
pages["project-event-cicd.png"]=(1024,682,DBASE%(1024,682)+'<h1 style="font-size:20px">Pipelines runtime et CI/CD</h1>'+
 '<div class=row style="gap:10px;margin-bottom:26px">'+'<div class=arr>➜</div>'.join(f'<div class=chip style="flex:0">{t}</div>' for t in ["Git","Compilation","Tests","Analyse qualité","Package","Dépôt d\'artefacts"])+'</div>'+
 flow(box("Build",["Jenkins","Maven"]),box("Qualité",["Analyse statique","Tests unitaires"]),box("Livraison",["Docker","Kubernetes"])))

for name,(w,h,html) in pages.items():
    f=os.path.join(HERE,name+".html"); open(f,"w",encoding="utf-8").write(html)
    subprocess.run([EDGE,"--headless","--disable-gpu","--user-data-dir="+os.path.join(os.environ["TEMP"],"edge-mock"),"--hide-scrollbars",f"--window-size={w},{h}","--force-device-scale-factor=1",f"--screenshot={os.path.join(OUT,name)}","file:///"+f.replace("\\","/")],check=True,capture_output=True,timeout=60)
    os.remove(f); print("ok",name)
